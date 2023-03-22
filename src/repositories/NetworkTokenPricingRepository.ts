import { formatISO } from 'date-fns'
import { inject, injectable, singleton } from 'tsyringe'
import { HttpMethod, IHttpClient } from '../clients/HttpClient'
import { IServiceConfig } from '../config/IServiceConfig'
import { type CurrencyEnum } from '../enums/Currency'
import { type INetworkTokenPricingRepository } from '../interfaces/INetworkTokenPricingRepository'
import TokenPriceDTO from '../services/TokenPricing/TokenPriceDTO'

@singleton()
@injectable()
class NetworkTokenPricingRepository implements INetworkTokenPricingRepository {
  constructor (
    @inject('IHttpClient')
    private readonly httpClient: IHttpClient,
    @inject('IServiceConfig')
    private readonly config: IServiceConfig
  ) {}

  async getPricingByNetworkIdTokenAddressTimestamp (networkId: string, tokenAddress: string, timestamp: number, currency: CurrencyEnum): Promise<TokenPriceDTO> {
    const price = await this.httpClient.call({
      method: HttpMethod.POST,
      url: `${this.config.coinshiftPricingAPIBaseUrl}/convert`,
      headers: {
        'X-CLIENT-ID': 'api_user',
        'X-CLIENT-SECRET': 'api_secret'
      },
      data: {
        chain_id: networkId,
        address: tokenAddress,
        currency,
        timestamp: formatISO(new Date(timestamp)),
        include_token_info: false
      }
    })

    console.log({ price })

    if (price !== null) return new TokenPriceDTO(price.data)

    return new TokenPriceDTO()
  }
}

export {
  NetworkTokenPricingRepository
}
