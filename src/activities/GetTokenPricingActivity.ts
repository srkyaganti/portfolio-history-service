import { type BalanceSnapshots, type Prisma } from '@prisma/client'
import { chunk } from 'lodash'
import Config from '../config'
import ErrorCodes from '../errors/ErrorCodes'
import RetryableActivityError from '../errors/RetryableActivityError'
import { type IServiceConfig } from '../interfaces/IServiceConfig'
import { type ILogger } from '../logger/ILogger'
import { CSLogger } from '../logger/Logger'
import { BalanceSnapshotService } from '../services/BalanceSnapshot/BalanceSnapshotService'
import { type IBalanceSnapshotService } from '../services/BalanceSnapshot/IBalanceSnapshotService'
import { type INetworkToken } from '../services/NetworkToken/INetworkTokenRepository'
import { type INetworkTokenPricingService } from '../services/NetworkTokenPricing/INetworkTokenPricingService'
import { NetworkTokenPricingService } from '../services/NetworkTokenPricing/NetworkTokenPricingService'
import type TokenPriceDTO from '../services/NetworkTokenPricing/TokenPriceDTO'
import { BigNumberUtils } from '../utils/bigNumber'
import DateUtils from '../utils/dateUtils'
import { type IBigNumberUtils } from '../utils/IBigNumberUtils'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'
import {
  type IGetTokenPricingActivity,
  type IGetTokenPricingActivityRequest,
  type IGetTokenPricingActivityResponse
} from './interfaces/IGetTokenPricingActivity'
import { InterActivityFileFactory } from './utils/InterActivityFileFactory'

class GetTokenPricingActivity implements IGetTokenPricingActivity {
  private readonly networkTokenPricingService: INetworkTokenPricingService
  private readonly balanceSnapshotService: IBalanceSnapshotService
  private readonly bigNumberUtils: IBigNumberUtils
  private readonly logger: ILogger
  private readonly dateUtils: DateUtils
  private readonly activityFileService: InterActivityFileFactory
  private readonly config: IServiceConfig
  constructor() {
    this.activityFileService = new InterActivityFileFactory()
    this.networkTokenPricingService = new NetworkTokenPricingService()
    this.balanceSnapshotService = new BalanceSnapshotService()
    this.bigNumberUtils = new BigNumberUtils()
    this.logger = new CSLogger()
    this.dateUtils = new DateUtils()
    this.config = new Config()
  }

  private getFiatBalanceFromTokenBalance(
    tokenBalance: string,
    tokenPrice: number,
    tokenDetails: INetworkToken
  ): string {
    const tokenBalanceBN = this.bigNumberUtils.from(tokenBalance)
    const tokenDecimalsBN = this.bigNumberUtils
      .from(10)
      .pow(tokenDetails.decimals)
    const fiatBalanceBN = tokenBalanceBN
      .multipliedBy(tokenPrice)
      .div(tokenDecimalsBN)
    return fiatBalanceBN.toFixed(8)
  }

  private getTokenDetailsFromTokenList(
    tokenList: INetworkToken[],
    tokenAddress: string
  ): INetworkToken | undefined {
    return tokenList.find(({ address: existingTokenAddress }) => {
      return tokenAddress.toLowerCase() === existingTokenAddress.toLowerCase()
    })
  }

  private buildUpdateDiffOfBalanceSnapshots(
    jobId: string,
    balanceResponses: BalanceSnapshots[],
    pricingResponses: TokenPriceDTO[],
    tokenList: Record<string, INetworkToken[]>
  ): Prisma.BalanceSnapshotsUpdateManyArgs[] {
    const updateDiff: Prisma.BalanceSnapshotsUpdateManyArgs[] = []
    balanceResponses.forEach((balanceResponse) => {
      const { tokenAddress, networkId, blockTimestamp, hashKey, tokenBalance } =
        balanceResponse
      const tokenDetails = this.getTokenDetailsFromTokenList(
        tokenList[networkId],
        tokenAddress
      )
      if (tokenDetails === undefined) {
        throw new RetryableActivityError(
          `Token details not found for token address ${tokenAddress} and network id ${networkId}`,
          ErrorCodes.TOKEN_DETAILS_NOT_FOUND
        )
      }

      const pricingResponse = pricingResponses.find((pricingResponseItem) => {
        const blockTimestampAsNumber = Number(blockTimestamp)
        const nearestNextStartOfDayTimestamp =
          this.dateUtils.getNearestNextStartOfDay(blockTimestampAsNumber)
        const pricingTokenAddress =
          pricingResponseItem.token.address.toLowerCase()

        const tokenAddressLowerCase = tokenAddress.toLowerCase()

        return (
          pricingTokenAddress === tokenAddressLowerCase &&
          pricingResponseItem.token.chain_id === networkId &&
          pricingResponseItem.timestamp === nearestNextStartOfDayTimestamp
        )
      })

      // Compute diff to update
      let priceDataDiff
      if (pricingResponse === null || pricingResponse === undefined) {
        priceDataDiff = {
          tokenDetails
        }
      } else {
        priceDataDiff = {
          fiatBalance: this.getFiatBalanceFromTokenBalance(
            tokenBalance,
            pricingResponse.price,
            tokenDetails
          ),
          priceSnapshot: pricingResponse ?? null,
          tokenDetails,
          currency: pricingResponse.currency
        }
      }
      updateDiff.push({
        where: {
          hashKey,
          jobsId: jobId
        },
        data: priceDataDiff as any
      })
    })

    return updateDiff
  }

  async run(
    input: IActivityRequest<IGetTokenPricingActivityRequest>
  ): Promise<IActivityResponse<IGetTokenPricingActivityResponse>> {
    /**
     * 1. query by JobId
     * 2. call pricing service
     * 3. save to db
     */

    const {
      data: { jobId, fileId, fileType, workflowId }
    } = input

    const pricingRequestsParams: Array<{
      networkId: string
      tokenAddress: string
      blockNumber: number
      blockTimestamp: number
    }> = []

    const balanceResponses =
      await this.balanceSnapshotService.getBalanceSnapshotsByJobId(jobId)

    if (balanceResponses === null) {
      return {
        success: true,
        errorCode: ErrorCodes.NO_BALANCE_SNAPSHOTS_FOUND,
        output: {
          fileId,
          fileType,
          jobId,
          workflowId
        }
      }
    }

    balanceResponses.forEach(
      ({ tokenAddress, networkId, blockNumber, blockTimestamp }) => {
        pricingRequestsParams.push({
          networkId,
          tokenAddress,
          blockTimestamp: Number(blockTimestamp),
          blockNumber: Number(blockNumber)
        })
      }
    )

    this.logger.info(
      `Total ${pricingRequestsParams.length} pricing requests to make workflowId: ${workflowId} jobId: ${jobId} workflowId:${workflowId}`
    )

    const pricingRequestChunks = chunk(
      pricingRequestsParams,
      Number(this.config.PRICING_REQUEST_CHUNK_SIZE)
    )

    this.logger.info(
      `creating token price chunks of size: ${this.config.PRICING_REQUEST_CHUNK_SIZE}  jobId: ${jobId} workflowId: ${workflowId}`
    )

    const chunkResponses: TokenPriceDTO[] = []
    const chunksLength = pricingRequestChunks.length

    // eslint-disable-next-line no-loops/no-loops
    for (const [i, chunk] of pricingRequestChunks.entries()) {
      const pricingRequests: Array<Promise<TokenPriceDTO | null>> = []

      // eslint-disable-next-line no-loops/no-loops
      for (const { networkId, tokenAddress, blockTimestamp } of chunk) {
        const chunkRequ =
          this.networkTokenPricingService.getTokenPriceAtNearestTimestamp(
            networkId,
            tokenAddress,
            blockTimestamp
            // placeholder param for currency
          )

        pricingRequests.push(chunkRequ)
      }
      this.logger.info(
        `starting to process ${i}/${chunksLength} :: at ${Date.now()} workflowId: ${workflowId} jobId: ${jobId}`
      )

      const eachChunkResponse = await Promise.all(pricingRequests)
      chunkResponses.push(eachChunkResponse as any)

      this.logger.info(
        `finished to process ${i}/${chunksLength} chunks processed :: at ${Date.now()} workflowId: ${workflowId} jobId: ${jobId}`
      )
    }

    const pricingResponses = (await Promise.all(chunkResponses)).flat(2)

    const { tokens: tokenList } = await this.activityFileService.getFile(
      fileId,
      fileType
    )

    const updatedBalanceSnapshotsQueries =
      this.buildUpdateDiffOfBalanceSnapshots(
        jobId,
        balanceResponses,
        pricingResponses.filter(
          (priceResponseItem) => priceResponseItem !== null
        ),
        tokenList
      )

    try {
      // TODO: chunk manually
      const updateResponse =
        await this.balanceSnapshotService.updateBalanceSnapshotMany(
          updatedBalanceSnapshotsQueries
        )
      const successCount = updateResponse.reduce(
        (acc, { count }) => acc + count,
        0
      )
      this.logger.info(
        `Updated ${successCount}/${updateResponse.length} balance snapshots workflowId: ${workflowId} jobId: ${jobId}`
      )
    } catch (updateError) {
      this.logger.error(updateError, 'Error updating balance snapshots')
    }

    return {
      success: true,
      output: {
        jobId,
        fileId,
        fileType,
        workflowId
      }
    }
  }
}

export { GetTokenPricingActivity }
