import { inject, injectable } from 'tsyringe'
import { CurrencyEnum } from '../../enums/Currency'
import { INetworkTokenPricingRepository } from './INetworkTokenPricingRepository'
import { type INetworkTokenPricingService } from './INetworkTokenPricingService'
import type TokenPriceDTO from './TokenPriceDTO'

@injectable()
class NetworkTokenPricingService implements INetworkTokenPricingService {
  constructor(
    @inject('INetworkTokenPricingRepository')
    readonly networkTokenPricingRepository: INetworkTokenPricingRepository
  ) {}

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
