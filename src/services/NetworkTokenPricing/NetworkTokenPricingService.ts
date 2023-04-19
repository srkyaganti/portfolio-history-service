import { CurrencyEnum } from '../../enums/Currency'
import { type INetworkTokenPricingRepository } from './INetworkTokenPricingRepository'
import { type INetworkTokenPricingService } from './INetworkTokenPricingService'
import { NetworkTokenPricingRepository } from './NetworkTokenPricingRepository'
import type TokenPriceDTO from './TokenPriceDTO'

class NetworkTokenPricingService implements INetworkTokenPricingService {
  private readonly networkTokenPricingRepository: INetworkTokenPricingRepository
  constructor() {
    this.networkTokenPricingRepository = new NetworkTokenPricingRepository()
  }

  async getTokenPriceAtNearestTimestamp(
    networkId: string,
    tokenAddress: string,
    timestamp: number,
    currency = CurrencyEnum.USD
  ): Promise<TokenPriceDTO | null> {
    // console.log('fetching token price for: ', tokenAddress, timestamp, symbol)
    const tokenPriceData =
      await this.networkTokenPricingRepository.getPricingByNetworkIdTokenAddressTimestamp(
        networkId,
        tokenAddress,
        timestamp,
        currency
      )
    if (tokenPriceData === null) {
      console.log(
        `Couldn't find ${currency} token price for ${tokenAddress} at ${timestamp}`
      )
    }

    return tokenPriceData
  }
}

export { NetworkTokenPricingService }
