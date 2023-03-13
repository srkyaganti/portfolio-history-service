import { formatISO } from 'date-fns'
import { container, injectable, singleton } from 'tsyringe'
import { HttpMethod, type HttpClient } from '../clients/HttpClient'
import { type INetworkTokenPricingRepository } from '../interfaces/INetworkTokenPricingRepository'
import TokenPriceDTO from '../services/TokenPricing/TokenPriceDTO'

@singleton()
@injectable()
class NetworkTokenPricingRepository implements INetworkTokenPricingRepository {
  httpClient = container.resolve<HttpClient>('IHttpClient')

  async getPricingByNetworkIdTokenAddressTimestamp (tokenAddress: string, networkId: string, timestamp: number): Promise<TokenPriceDTO> {
    const price = await this.httpClient.call({
      method: HttpMethod.POST,
      url: `${process.env.COINSHIFT_PRICING_API_BASE_URL}/convert`,
      data: {
        chain_id: networkId,
        address: tokenAddress,
        currency: 'USD',
        timestamp: formatISO(new Date(timestamp)),
        include_token_info: false
      }

    })
    console.log({ price })
    return new TokenPriceDTO()
  }
}

export {
  NetworkTokenPricingRepository
}
