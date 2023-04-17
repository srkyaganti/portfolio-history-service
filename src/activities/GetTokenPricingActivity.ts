import { chunk } from 'lodash'
import { inject, injectable } from 'tsyringe'
import ErrorCodes from '../errors/ErrorCodes'
import { IBalanceSnapshotService } from '../services/BalanceSnapshot/IBalanceSnapshotService'
import { INetworkTokenPricingService } from '../services/NetworkTokenPricing/INetworkTokenPricingService'
import type TokenPriceDTO from '../services/NetworkTokenPricing/TokenPriceDTO'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'
import {
  type IGetTokenPricingActivity,
  type IGetTokenPricingActivityRequest,
  type IGetTokenPricingActivityResponse
} from './interfaces/IGetTokenPricingActivity'
import { IInterActivityFileFactory } from './interfaces/IInterActivityFileFactory'

@injectable()
class GetTokenPricingActivity implements IGetTokenPricingActivity {
  constructor(
    @inject('INetworkTokenPricingService')
    private readonly networkTokenPricingService: INetworkTokenPricingService,
    @inject('IInterActivityFileFactory')
    private readonly activityFileService: IInterActivityFileFactory,

    @inject('IBalanceSnapshotService')
    private readonly balanceSnapshotService: IBalanceSnapshotService
  ) {}

  async run(
    input: IActivityRequest<IGetTokenPricingActivityRequest>
  ): Promise<IActivityResponse<IGetTokenPricingActivityResponse>> {
    /**
     * 1. query by JobId
     * 2. call pricing service
     * 3. save to db
     */

    const {
      data: { fileId, fileType }
    } = input

    const jobContextData = await this.activityFileService.getFile(
      fileId,
      fileType
    )

    const pricingRequestsParams: Array<{
      networkId: string
      tokenAddress: string
      blockNumber: number
      blockTimestamp: number
    }> = []

    const { jobId } = jobContextData

    const balanceResponses =
      await this.balanceSnapshotService.getBalanceSnapshotsByJobId(jobId)

    if (balanceResponses === null) {
      return {
        success: true,
        errorCode: ErrorCodes.NO_BALANCE_SNAPSHOTS_FOUND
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

    // resolvedBlocks.forEach(({ blockNumber, blockTimestamp, networkId }) => {
    //   console.log(`${tokenMap[networkId].length} tokens for ${networkId}`)
    //   tokenMap[networkId].forEach((tokenAddress) => {
    //     pricingRequestsParams.push({
    //       networkId,
    //       tokenAddress,
    //       blockTimestamp,
    //       blockNumber
    //     })
    //   })
    // })

    // const getTokenPrice = (
    //   tokenAddress: string,
    //   networkId: string,
    //   blockTimestamp: number,
    //   pricingResponses: TokenPriceDTO[]
    // ): TokenPriceDTO | undefined => {
    //   return pricingResponses.find((obj) => {
    //     return (
    //       obj.tokenDetails.address.toLowerCase() ===
    //         tokenAddress.toLowerCase() &&
    //       obj.tokenDetails.chain_id === networkId &&
    //       obj.timestamp === blockTimestamp
    //     )
    //   })
    // }

    console.log(
      `Total ${pricingRequestsParams.length} pricing requests to make`
    )

    const pricingRequestChunks = chunk(pricingRequestsParams, 400)

    const chunkResponses: Array<Promise<any>> = []
    const chunksLength = pricingRequestChunks.length
    pricingRequestChunks.forEach((chunk, i) => {
      const pricingRequests: Array<Promise<TokenPriceDTO>> = []

      chunk.forEach(({ networkId, tokenAddress, blockTimestamp }) => {
        pricingRequests.push(
          this.networkTokenPricingService.getTokenPriceAtNearestTimestamp(
            networkId,
            tokenAddress,
            blockTimestamp
          )
        )
      })
      chunkResponses.push(Promise.all(pricingRequests))
      console.log(`${i}/${chunksLength} chunks processed`)
    })

    const awaitAllChunks = await Promise.all(chunkResponses)

    const pricingResponses = (await Promise.all(awaitAllChunks)).flat(2)

    console.log({
      pricingResponses
    })

    return {
      success: false,
      errorCode: ErrorCodes.ACTIVITY_NOT_IMPLEMENTED
    }
  }
}

export { GetTokenPricingActivity }
