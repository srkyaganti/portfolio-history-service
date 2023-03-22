import { inject, injectable } from 'tsyringe'
import { CurrencyEnum } from '../../enums/Currency'
import { INetworkTokenPricingRepository } from '../../interfaces/INetworkTokenPricingRepository'
import { type INetworkTokenPricingService } from '../../interfaces/INetworkTokenPricingService'
import TokenPriceDTO from './TokenPriceDTO'

@injectable()
class NetworkTokenPricingService implements INetworkTokenPricingService {
  constructor (
    @inject('INetworkTokenPricingRepository')
    readonly networkTokenPricingRepository: INetworkTokenPricingRepository
  ) {}

  async getTokenPrice (networkId: string, tokenAddress: string, timestamp: number, currency = CurrencyEnum.USD): Promise<TokenPriceDTO[]> {
    const price = await this.networkTokenPricingRepository.getPricingByNetworkIdTokenAddressTimestamp(networkId, tokenAddress, timestamp, currency)

    return ([new TokenPriceDTO(price)])
  }
}

export { NetworkTokenPricingService }
