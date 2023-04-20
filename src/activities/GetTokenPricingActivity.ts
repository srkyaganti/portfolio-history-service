import { type BalanceSnapshots, type Prisma } from '@prisma/client'
import { getTime } from 'date-fns'
import { chunk } from 'lodash'
import ErrorCodes from '../errors/ErrorCodes'
import { BalanceSnapshotService } from '../services/BalanceSnapshot/BalanceSnapshotService'
import { type IBalanceSnapshotService } from '../services/BalanceSnapshot/IBalanceSnapshotService'
import { type INetworkTokenPricingService } from '../services/NetworkTokenPricing/INetworkTokenPricingService'
import { type IPricingTokenResponse } from '../services/NetworkTokenPricing/IPricingTokenResponse'
import { NetworkTokenPricingService } from '../services/NetworkTokenPricing/NetworkTokenPricingService'
import type TokenPriceDTO from '../services/NetworkTokenPricing/TokenPriceDTO'
import { BigNumberUtils } from '../utils/bigNumber'
import { type IBigNumberUtils } from '../utils/IBigNumberUtils'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'
import {
  type IGetTokenPricingActivity,
  type IGetTokenPricingActivityRequest,
  type IGetTokenPricingActivityResponse
} from './interfaces/IGetTokenPricingActivity'
import { type IInterActivityFileFactory } from './interfaces/IInterActivityFileFactory'
import { InterActivityFileFactory } from './utils/InterActivityFileFactory'

class GetTokenPricingActivity implements IGetTokenPricingActivity {
  private readonly networkTokenPricingService: INetworkTokenPricingService
  private readonly activityFileService: IInterActivityFileFactory
  private readonly balanceSnapshotService: IBalanceSnapshotService
  private readonly bigNumberUtils: IBigNumberUtils

  constructor() {
    this.activityFileService = new InterActivityFileFactory()
    this.networkTokenPricingService = new NetworkTokenPricingService()
    this.balanceSnapshotService = new BalanceSnapshotService()
    this.bigNumberUtils = new BigNumberUtils()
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

  private buildUpdateDiffOfBalanceSnapshots(
    jobId: string,
    balanceResponses: BalanceSnapshots[],
    pricingResponses: TokenPriceDTO[]
  ): Prisma.BalanceSnapshotsUpdateManyArgs[] {
    const updateDiff: Prisma.BalanceSnapshotsUpdateManyArgs[] = []

    balanceResponses.forEach((balanceResponse) => {
      const { tokenAddress, networkId, blockTimestamp, hashKey, tokenBalance } =
        balanceResponse

      const pricingResponse = pricingResponses.find((pricingResponseItem) => {
        const blockTimestampAsNumber = Number(blockTimestamp)
        const blockTimestampMillis = getTime(new Date(blockTimestampAsNumber))

        const pricingTokenAddress =
          pricingResponseItem.tokenDetails.address.toLowerCase()
        const tokenAddressLowerCase = tokenAddress.toLowerCase()

        return (
          pricingTokenAddress === tokenAddressLowerCase &&
          pricingResponseItem.tokenDetails.chain_id === networkId &&
          pricingResponseItem.timestamp === blockTimestampMillis
        )
      })

      if (pricingResponse === null || pricingResponse === undefined) {
        return
      }
      const { tokenDetails, ...priceSnapshot } = pricingResponse
      const priceDataDiff = {
        fiatBalance: this.getFiatBalanceFromTokenBalance(
          tokenBalance,
          pricingResponse.price,
          pricingResponse.tokenDetails
        ),
        priceSnapshot,
        tokenDetails: pricingResponse.tokenDetails,
        currency: pricingResponse.currency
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

    // const jobContextData = await this.activityFileService.getFile(
    //   fileId,
    //   fileType
    // )

    const pricingRequestsParams: Array<{
      networkId: string
      tokenAddress: string
      blockNumber: number
      blockTimestamp: number
    }> = []

    // const { jobId } = jobContextData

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

    console.log(
      `Total ${pricingRequestsParams.length} pricing requests to make`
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
          )

        pricingRequests.push(chunkRequ)
      }
      console.log(
        `starting to process ${i}/${chunksLength} :: at`,
        performance.now()
      )

      const eachChunkResponse = await Promise.all(pricingRequests)
      chunkResponses.push(eachChunkResponse as any)

      console.log(
        `${i}/${chunksLength} chunks processed :: at`,
        performance.now()
      )
    }

    const pricingResponses = (await Promise.all(chunkResponses)).flat(2)

    const updatedBalanceSnapshotsQueries =
      this.buildUpdateDiffOfBalanceSnapshots(
        jobId,
        balanceResponses,
        pricingResponses.filter(
          (priceResponseItem) => priceResponseItem !== null
        )
      )

    try {
      // TODO: chunk manually
      const updateResponse =
        await this.balanceSnapshotService.updateBalanceSnapshotMany(
          updatedBalanceSnapshotsQueries
        )

      updateResponse.forEach((updateItem) => {
        console.log(`Updated ${updateItem.count} balance snapshots`)
      })
    } catch (updateError) {
      console.log({ updateError })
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
