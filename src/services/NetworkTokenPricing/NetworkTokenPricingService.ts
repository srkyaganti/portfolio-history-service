import { inject, injectable } from 'tsyringe'
import { CurrencyEnum } from '../../enums/Currency'
import { INetworkTokenPricingRepository } from '../../interfaces/INetworkTokenPricingRepository'
import { type INetworkTokenPricingService } from '../../interfaces/INetworkTokenPricingService'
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
  ): Promise<TokenPriceDTO> {
    // console.log('fetching token price for: ', tokenAddress, timestamp, symbol)
    return await this.networkTokenPricingRepository.getPricingByNetworkIdTokenAddressTimestamp(
      networkId,
      tokenAddress,
      timestamp,
      currency
    )
  }
}

export { NetworkTokenPricingService }
