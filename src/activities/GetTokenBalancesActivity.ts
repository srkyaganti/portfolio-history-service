import { plainToClass } from 'class-transformer'
import ErrorCodes from '../errors/ErrorCodes'
import { BalanceSnapshotDTO } from '../services/BalanceSnapshot/BalanceDTO'
import { type IBalanceSnapshotService } from '../services/BalanceSnapshot/IBalanceSnapshotService'
import { type IBlockDaterService } from '../services/BlockchainBlocks/IBlockDaterService'
import { type IFileService } from '../services/File/IFileService'
import { type IJobService } from '../services/Job/IJobService'
import { type IBalanceMulticallRequest } from '../services/Web3Service/IBalanceMulticallRequest'
import { type IMultiCallService } from '../services/Web3Service/IMultiCallService'
import { type IBigNumberUtils } from '../utils/IBigNumberUtils'
import { type IDateUtils } from '../utils/IDateUtils'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'
import { type IInterActivityFileFactory } from './interfaces/IInterActivityFileFactory'

import { type Prisma } from '@prisma/client'
import { endOfDay } from 'date-fns'
import { v4 as uuid4 } from 'uuid'
import InternalError from '../errors/InternalError'
import { BalanceSnapshotService } from '../services/BalanceSnapshot/BalanceSnapshotService'
import BlockDaterService from '../services/BlockchainBlocks/BlockDaterService'
import { FileService } from '../services/File/FileService'
import JobService from '../services/Job/JobService'
import { MultiCallService } from '../services/Web3Service/MultiCallService'
import { BigNumberUtils } from '../utils/bigNumber'
import DateUtils from '../utils/DateUtils'
import {
  type IGetTokenBalancesActivity,
  type IGetTokenBalancesActivityRequest,
  type IGetTokenBalancesActivityResponse
} from './interfaces/IGetTokenBalancesActivity'
import { InterActivityFileFactory } from './utils/InterActivityFileFactory'

class GetTokenBalancesActivity implements IGetTokenBalancesActivity {
  private readonly jobService: IJobService
  private readonly blockDaterService: IBlockDaterService
  private readonly multiCallService: IMultiCallService
  private readonly balanceSnapshotService: IBalanceSnapshotService
  private readonly bigNumberUtils: IBigNumberUtils
  private readonly fileService: IFileService
  private readonly activityFileService: IInterActivityFileFactory
  private readonly dateUtils: IDateUtils

  constructor() {
    this.jobService = new JobService()
    this.blockDaterService = new BlockDaterService()
    this.multiCallService = new MultiCallService()
    this.balanceSnapshotService = new BalanceSnapshotService()
    this.bigNumberUtils = new BigNumberUtils()
    this.fileService = new FileService()
    this.activityFileService = new InterActivityFileFactory()
    this.dateUtils = new DateUtils()
  }

  public async run(
    input: IActivityRequest<IGetTokenBalancesActivityRequest>
  ): Promise<IActivityResponse<IGetTokenBalancesActivityResponse>> {
    /**
     * for each network
     * - perform tokens x accounts per blockNumber -> Record<blockNumber, [{ token, account }]>
     * - for each blockNumber, chunk the above data into chunks of 1000
     * - filter out chunks that have already been processed
     * - pack each chunk into multicall
     * - perform 10 multicalls at a time using Promise.all
     * - save to db b/w iterations
     */

    const {
      data: { fileId, fileType, workflowId }
    } = input

    const jobContextData = await this.activityFileService.getFile(
      fileId,
      fileType
    )

    const balanceRequests: Array<Promise<IBalanceMulticallRequest[]>> = []
    const {
      tokens: tokenMap,
      blocks: resolvedBlocks,
      accounts,
      jobId
    } = jobContextData

    resolvedBlocks.forEach(({ blockNumber, networkId }) => {
      const currentAccounts = accounts
        .filter((account) => account.networkId === networkId)
        .map((account) => account.address)

      balanceRequests.push(
        this.multiCallService.getBalanceAtBlockForAccountsAndTokens(
          networkId,
          currentAccounts,
          tokenMap[networkId],
          blockNumber
        )
      )
    })

    const getBlockTimestamp = (blockNumber: number): number => {
      const foundBlock = resolvedBlocks.find(
        ({ blockNumber: currBlockNumber }) => currBlockNumber === blockNumber
      )

      if (foundBlock === undefined || foundBlock === null) {
        throw new InternalError('Block not found', ErrorCodes.BLOCK_NOT_FOUND)
      }

      return foundBlock.blockTimestamp
    }

    const balanceResponses = (await Promise.all(balanceRequests)).flat(2)

    const modifiedBalanceResponses = balanceResponses
      .filter(({ tokenBalance }) => {
        // filter out undefined and null balances --
        // these are contracts that have not been created by the time of the block
        return (
          tokenBalance !== undefined &&
          tokenBalance !== null &&
          tokenBalance !== '0'
        )
      })
      .map(({ tokenBalance, key }) => {
        const [networkId, tokenAddress, accountAddress, blockNumber] =
          key.split('#')
        const tokenPriceHash = `${networkId}#${tokenAddress}#${blockNumber}`

        const numBlockNumber = this.bigNumberUtils.from(blockNumber).toNumber()
        const blockTimestamp = getBlockTimestamp(numBlockNumber)

        const tokenBalanceBN = this.bigNumberUtils.from(tokenBalance)
        const balanceSnapshot = plainToClass(
          BalanceSnapshotDTO,
          {
            accountAddress,
            accountRefId: uuid4(), // TODO: getAccountRefId from jobDetails Metadata
            blockNumber: numBlockNumber,
            blockTimestamp,
            endOfDayTimestamp: endOfDay(blockTimestamp).getTime(),
            hashKey: key,
            jobsId: jobId,
            networkId,
            tokenAddress,
            tokenBalance: tokenBalanceBN.toString(),
            tokenPriceHash
          },
          {
            excludeExtraneousValues: true
          }
        ).toModel()

        return balanceSnapshot
      })

    // Save all snapshots to DB
    const balanceSnapshotCreateRequests =
      await this.balanceSnapshotService.createBalanceSnapshot(
        modifiedBalanceResponses as unknown as Prisma.BalanceSnapshotsCreateManyInput
      )

    const { count } = balanceSnapshotCreateRequests

    console.log(`Saved ${count} balance snapshots`)

    return {
      success: true,
      output: {
        jobId,
        workflowId
      }
    }
  }
}

export { GetTokenBalancesActivity }
