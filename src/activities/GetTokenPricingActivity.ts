import { type BalanceSnapshots, type Prisma } from '@prisma/client'
import { chunk } from 'lodash'
import ErrorCodes from '../errors/ErrorCodes'
import { CSLogger } from '../logger/Logger'
import { BalanceSnapshotService } from '../services/BalanceSnapshot/BalanceSnapshotService'
import { type IBalanceSnapshotService } from '../services/BalanceSnapshot/IBalanceSnapshotService'
import { type INetworkToken } from '../services/NetworkToken/INetworkTokenRepository'
import { type INetworkTokenPricingService } from '../services/NetworkTokenPricing/INetworkTokenPricingService'
import { type IPricingTokenResponse } from '../services/NetworkTokenPricing/IPricingTokenResponse'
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
  private readonly logger: CSLogger
  private readonly dateUtils: DateUtils
  private readonly activityFileService: InterActivityFileFactory
  constructor() {
    this.activityFileService = new InterActivityFileFactory()
    this.networkTokenPricingService = new NetworkTokenPricingService()
    this.balanceSnapshotService = new BalanceSnapshotService()
    this.bigNumberUtils = new BigNumberUtils()
    this.logger = new CSLogger()
    this.dateUtils = new DateUtils()
  }

  private getFiatBalanceFromTokenBalance(
    tokenBalance: string,
    tokenPrice: number,
    tokenDetails: IPricingTokenResponse
  ): string {
    const { decimals } = tokenDetails
    const tokenBalanceBN = this.bigNumberUtils.from(tokenBalance)
    const tokenDecimalsBN = this.bigNumberUtils.from(10).pow(decimals)
    const fiatBalanceBN = tokenBalanceBN
      .multipliedBy(tokenPrice)
      .div(tokenDecimalsBN)
    return fiatBalanceBN.toFixed(8)
  }

  private getTokenDetailsFromTokenList(
    tokenAddress: string,
    networkId: string
  ): IPricingTokenResponse {
    return {
      address: tokenAddress,
      chain_id: networkId,
      decimals: 18,
      name: 'Unknown',
      symbol: 'Unknown',
      logo_url: 'U',
      token_type: 'ERC20'
    }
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

      const pricingResponse = pricingResponses.find((pricingResponseItem) => {
        const blockTimestampAsNumber = Number(blockTimestamp)
        const nearest5MinTimestamp = this.dateUtils.getNearestRoundedTimestamp(
          blockTimestampAsNumber,
          '1d'
        )
        const pricingTokenAddress =
          pricingResponseItem.tokenDetails.address.toLowerCase()

        const tokenAddressLowerCase = tokenAddress.toLowerCase()

        return (
          pricingTokenAddress === tokenAddressLowerCase &&
          pricingResponseItem.tokenDetails.chain_id === networkId &&
          pricingResponseItem.timestamp === nearest5MinTimestamp
        )
      })
      let priceDataDiff
      if (pricingResponse === null || pricingResponse === undefined) {
        // fetch token details from existing token list InterActivity snapshot in S3
        const tokenDetails = tokenList[networkId].find(
          ({ address: existingTokenAddress }) => {
            return (
              tokenAddress.toLowerCase() === existingTokenAddress.toLowerCase()
            )
          }
        )

        priceDataDiff = {
          tokenDetails
        }
      } else {
        const { tokenDetails, ...priceSnapshot } = pricingResponse
        priceDataDiff = {
          fiatBalance: this.getFiatBalanceFromTokenBalance(
            tokenBalance,
            pricingResponse.price,
            pricingResponse.tokenDetails
          ),
          priceSnapshot: priceSnapshot ?? null,
          tokenDetails: pricingResponse.tokenDetails,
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

      // if (pricingResponse === null || pricingResponse === undefined) {
      //   return
      // }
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
      `Total ${pricingRequestsParams.length} pricing requests to make workflowId: ${workflowId} jobId: ${jobId}`
    )

    const pricingRequestChunks = chunk(pricingRequestsParams, 10)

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

      updateResponse.forEach((updateItem) => {
        this.logger.info(
          `Updated ${updateItem.count} balance snapshots for workflowId: ${workflowId} jobId: ${jobId}}`
        )
      })
    } catch (updateError) {
      this.logger.info({ updateError })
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
