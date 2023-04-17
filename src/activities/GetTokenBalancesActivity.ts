import { plainToClass } from 'class-transformer'
import { inject, injectable } from 'tsyringe'
import ErrorCodes from '../errors/ErrorCodes'
import { BalanceSnapshotDTO } from '../services/BalanceSnapshot/BalanceDTO'
import { IBalanceSnapshotService } from '../services/BalanceSnapshot/IBalanceSnapshotService'
import { IBlockDaterService } from '../services/BlockchainBlocks/IBlockDaterService'
import { IFileService } from '../services/File/IFileService'
import { IJobService } from '../services/Job/IJobService'
import { type IBalanceMulticallRequest } from '../services/Web3Service/IBalanceMulticallRequest'
import { IMultiCallService } from '../services/Web3Service/IMultiCallService'
import { IBigNumberUtils } from '../utils/IBigNumberUtils'
import { IDateUtils } from '../utils/IDateUtils'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'
import { IInterActivityFileFactory } from './interfaces/IInterActivityFileFactory'

import { type Prisma } from '@prisma/client'
import { endOfDay } from 'date-fns'
import { v4 as uuid4 } from 'uuid'
import InternalError from '../errors/InternalError'
import {
  type IGetTokenBalancesActivity,
  type IGetTokenBalancesActivityRequest,
  type IGetTokenBalancesActivityResponse
} from './interfaces/IGetTokenBalancesActivity'

@injectable()
class GetTokenBalancesActivity implements IGetTokenBalancesActivity {
  constructor(
    @inject('IJobService')
    private readonly jobService: IJobService,

    @inject('IBlockDaterService')
    private readonly blockDaterService: IBlockDaterService,
    @inject('IMultiCallService')
    private readonly multiCallService: IMultiCallService,
    @inject('IBalanceSnapshotService')
    private readonly balanceSnapshotService: IBalanceSnapshotService,
    @inject('IBigNumberUtils')
    private readonly bigNumberUtils: IBigNumberUtils,

    @inject('IFileService')
    private readonly fileService: IFileService,
    @inject('IInterActivityFileFactory')
    private readonly activityFileService: IInterActivityFileFactory,
    @inject('IDateUtils')
    private readonly dateUtils: IDateUtils
  ) {}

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
      data: { fileId, fileType }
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

    resolvedBlocks.forEach(({ blockNumber, blockTimestamp, networkId }) => {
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

    console.log({ balanceResponses })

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

        // const tokenPriceData = getTokenPrice(
        //   tokenAddress,
        //   networkId,
        //   blockTimestamp,
        //   // pricingResponses
        //   []
        // )
        // if (tokenPriceData === undefined)
        //   throw new Error(
        //     `Token Price not found ${tokenAddress} ${networkId} ${blockTimestamp}`
        //   )
        // const {
        //   tokenDetails,
        //   currency,
        //   bucketedTimestamp,
        //   createdAt,
        //   price,
        //   provider,
        //   providerLastUpdatedAt,
        //   requestedTimestamp
        // } = tokenPriceData

        // const decimals = tokenDetails.decimals ?? 18
        // const symbol = tokenDetails.symbol ?? 'USD'
        // const numDecimals = this.bigNumberUtils.from(decimals).toNumber()
        const tokenBalanceBN = this.bigNumberUtils.from(tokenBalance)
        // const tokenBalanceInWei = tokenBalanceBN
        //   .div(this.bigNumberUtils.from(10).pow(numDecimals))
        //   .decimalPlaces(numDecimals)

        // const fiatValue = tokenBalanceInWei.multipliedBy(price).toString()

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
            // fiatBalance: fiatValue,
            // priceSnapshot: {
            //   bucketedTimestamp,
            //   createdAt,
            //   currency,
            //   price,
            //   provider,
            //   providerLastUpdatedAt,
            //   requestedTimestamp
            // },
            // tokenDetails: {
            //   symbol,
            //   tokenAddress,
            //   decimals
            // }
          },
          {
            excludeExtraneousValues: true
          }
        )

        return balanceSnapshot
      })

    // Save all snapshots to DB
    const balanceSnapshotCreateRequests =
      await this.balanceSnapshotService.createBalanceSnapshot(
        modifiedBalanceResponses as unknown as Prisma.BalanceSnapshotsCreateManyInput
      )

    const { count } = balanceSnapshotCreateRequests

    console.log(`Saved ${count} balance snapshots`)

    if (count > 0) {
      return {
        success: true,
        output: {
          jobId
        }
      }
    }
    return {
      success: false,
      errorCode: ErrorCodes.ACTIVITY_NOT_IMPLEMENTED
    }
  }
}

export { GetTokenBalancesActivity }
