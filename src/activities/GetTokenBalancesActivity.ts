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
import NonRetryableActivityError from '../errors/NonRetryableActivityError'
import { type ILogger } from '../logger/ILogger'
import { CSLogger } from '../logger/Logger'
import { BalanceSnapshotService } from '../services/BalanceSnapshot/BalanceSnapshotService'
import BlockDaterService from '../services/BlockchainBlocks/BlockDaterService'
import { type BlockDTO } from '../services/BlockchainBlocks/BlockDTO'
import { FileService } from '../services/File/FileService'
import { type IAccount } from '../services/Job/IAccount'
import JobService from '../services/Job/JobService'
import { MultiCallService } from '../services/Web3Service/MultiCallService'
import { BigNumberUtils } from '../utils/bigNumber'
import DateUtils from '../utils/dateUtils'
import {
  type IGetTokenBalancesActivity,
  type IGetTokenBalancesActivityRequest,
  type IGetTokenBalancesActivityResponse
} from './interfaces/IGetTokenBalancesActivity'
import { InterActivityFileFactory } from './utils/InterActivityFileFactory'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime'
import RetryableActivityError from '../errors/RetryableActivityError'

class GetTokenBalancesActivity implements IGetTokenBalancesActivity {
  private readonly jobService: IJobService
  private readonly blockDaterService: IBlockDaterService
  private readonly multiCallService: IMultiCallService
  private readonly balanceSnapshotService: IBalanceSnapshotService
  private readonly bigNumberUtils: IBigNumberUtils
  private readonly fileService: IFileService
  private readonly activityFileService: IInterActivityFileFactory
  private readonly dateUtils: IDateUtils

  private readonly logger: ILogger

  constructor() {
    this.jobService = new JobService()
    this.blockDaterService = new BlockDaterService()
    this.multiCallService = new MultiCallService()
    this.balanceSnapshotService = new BalanceSnapshotService()
    this.bigNumberUtils = new BigNumberUtils()
    this.fileService = new FileService()
    this.activityFileService = new InterActivityFileFactory()
    this.dateUtils = new DateUtils()
    this.logger = new CSLogger()
  }

  private getBlockTimestamp(
    resolvedBlocks: BlockDTO[],
    blockNumber: number
  ): number {
    const foundBlock = resolvedBlocks.find(
      ({ blockNumber: currBlockNumber }) => currBlockNumber === blockNumber
    )

    if (foundBlock === undefined || foundBlock === null) {
      throw new NonRetryableActivityError(
        'Block not found',
        ErrorCodes.BLOCK_NOT_FOUND
      )
    }

    return foundBlock.blockTimestamp
  }

  private getAccountRefId(
    accountAddress: string,
    accounts: IAccount[]
  ): string | null {
    const foundAccount = accounts.find(
      ({ address }) => address.toLowerCase() === accountAddress.toLowerCase()
    )

    if (foundAccount === undefined || foundAccount === null) {
      return null
    }

    return foundAccount.accountRefId
  }

  public async run(
    input: IActivityRequest<IGetTokenBalancesActivityRequest>
  ): Promise<IActivityResponse<IGetTokenBalancesActivityResponse>> {
    /**
     * for each network
     * - perform tokens x accounts per blockNumber -> Record<blockNumber, [{ token, account }]>
     * - for each blockNumber, chunk the above data into chunks of 1000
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

    const balanceRequests: IBalanceMulticallRequest[][] = []
    const {
      tokens: tokenMap,
      blocks: resolvedBlocks,
      accounts,
      jobId
    } = jobContextData

    // eslint-disable-next-line no-loops/no-loops
    for (const { blockNumber, networkId } of resolvedBlocks) {
      const currentAccounts = accounts
        .filter((account) => account.networkId === networkId)
        .map((account) => account.address)

      this.logger.info(
        `fetching balance for :: ${blockNumber} on network ${networkId}  workflowId: ${workflowId} jobId: ${jobId}`
      )

      const balanceResponse =
        await this.multiCallService.getBalanceAtBlockForAccountsAndTokens(
          networkId,
          currentAccounts,
          tokenMap[networkId],
          blockNumber,
          workflowId,
          jobId
        )
      balanceRequests.push(balanceResponse)
    }

    const modifiedBalanceResponses = balanceRequests
      .flat(2)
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
        const blockTimestamp = this.getBlockTimestamp(
          resolvedBlocks,
          numBlockNumber
        )

        const tokenBalanceBN = this.bigNumberUtils.from(tokenBalance)

        const startOfNextDay =
          this.dateUtils.getNearestNextStartOfDay(blockTimestamp)

        const balanceSnapshot = plainToClass(
          BalanceSnapshotDTO,
          {
            accountAddress,
            accountRefId: this.getAccountRefId(accountAddress, accounts), // TODO: getAccountRefId from jobDetails Metadata
            blockNumber: numBlockNumber,
            blockTimestamp,
            endOfDayTimestamp: startOfNextDay - 1,
            startOfDayTimestamp: startOfNextDay,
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

    try {
      // Save all snapshots to DB
      // const balanceSnapshotCreateRequests =
        await this.balanceSnapshotService.createBalanceSnapshot(modifiedBalanceResponses)

      // const { count } = balanceSnapshotCreateRequests
      //
      // this.logger.info(
      //   `Saved ${count} balance snapshots workflowId: ${workflowId} jobId: ${jobId}`
      // )

      return {
        success: true,
        output: {
          jobId,
          workflowId
        }
      }
    } catch (err) {
      this.logger.error(JSON.stringify(err))

      if (err && err instanceof PrismaClientKnownRequestError) {
        if (err.code === 'P1017') {
          throw new RetryableActivityError(
            'Prisma error: P1017: Server disconnected',
            ErrorCodes.DATABASE_CONNECTION_LOST
          )
        }
      }

      return {
        success: false,
        errorCode: ErrorCodes.INTERNAL_ERROR,
        output: {
          jobId,
          workflowId
        }
      }
    }
  }
}

export { GetTokenBalancesActivity }
