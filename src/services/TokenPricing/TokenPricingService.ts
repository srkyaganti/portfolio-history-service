import { inject, injectable } from 'tsyringe'
import { INetworkTokenPricingRepository } from '../../interfaces/INetworkTokenPricingRepository'
import type NetworkTokenDTO from '../NetworkToken/NetworkTokenDTO'
import TokenPriceDTO from './TokenPriceDTO'

@injectable()
class TokenPricingService {
  NetworkTokenPricingRepository: INetworkTokenPricingRepository

  constructor (@inject('INetworkTokenPricingRepository') readonly _NetworkTokenPricingRepository: INetworkTokenPricingRepository) {
    this.NetworkTokenPricingRepository = _NetworkTokenPricingRepository
  }

  async getPrices (tokens: NetworkTokenDTO[]): Promise<TokenPriceDTO[]> {
    // ...
    // const prices = await this.NetworkTokenPricingRepository.getPricingByTokenTimestamp(tokens)
    // ...

    return ([new TokenPriceDTO()])
  }
}

export { TokenPricingService }
