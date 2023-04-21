import { CurrencyEnum } from '../../enums/Currency'
import { CSLogger } from '../../logger/Logger'
import { type INetworkTokenPricingRepository } from './INetworkTokenPricingRepository'
import { type INetworkTokenPricingService } from './INetworkTokenPricingService'
import { NetworkTokenPricingRepository } from './NetworkTokenPricingRepository'
import type TokenPriceDTO from './TokenPriceDTO'

class NetworkTokenPricingService implements INetworkTokenPricingService {
  private readonly networkTokenPricingRepository: INetworkTokenPricingRepository
  private readonly logger: CSLogger
  constructor() {
    this.networkTokenPricingRepository = new NetworkTokenPricingRepository()
    this.logger = new CSLogger()
  }

  async getTokenPriceAtNearestTimestamp(
    networkId: string,
    tokenAddress: string,
    timestamp: number,
    currency = CurrencyEnum.USD
  ): Promise<TokenPriceDTO | null> {
    const tokenPriceData =
      await this.networkTokenPricingRepository.getPricingByNetworkIdTokenAddressTimestamp(
        networkId,
        tokenAddress,
        timestamp,
        currency
      )
    if (tokenPriceData === null) {
      this.logger.info(
        `Couldn't find ${currency} token price for ${tokenAddress} at ${timestamp}`
      )
    }

    return tokenPriceData
  }
}

export { NetworkTokenPricingService }
