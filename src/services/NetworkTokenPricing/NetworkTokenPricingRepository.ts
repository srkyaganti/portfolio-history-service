import { formatISO } from 'date-fns'
import { inject, injectable, singleton } from 'tsyringe'
import { HttpMethod, IHttpClient } from '../../clients/HttpClient'
import { type CurrencyEnum } from '../../enums/Currency'
import { type INetworkTokenPricingRepository } from '../../interfaces/INetworkTokenPricingRepository'
import {
  type INetworkTokenPricingRequest,
  type INetworkTokenPricingResponse
} from '../../interfaces/INetworkTokenPricingService'
import { IServiceConfig } from '../../interfaces/IServiceConfig'
import TokenPriceDTO from './TokenPriceDTO'

@singleton()
@injectable()
class NetworkTokenPricingRepository implements INetworkTokenPricingRepository {
  constructor(
    @inject('IHttpClient')
    private readonly httpClient: IHttpClient,
    @inject('IServiceConfig')
    private readonly config: IServiceConfig
  ) {}

  async getPricingByNetworkIdTokenAddressTimestamp(
    networkId: string,
    tokenAddress: string,
    timestamp: number,
    currency: CurrencyEnum
  ): Promise<TokenPriceDTO> {
    const price = await this.httpClient.call<
      INetworkTokenPricingRequest,
      INetworkTokenPricingResponse
    >({
      method: HttpMethod.POST,
      url: `${this.config.coinshiftPricingAPIBaseUrl}/convert/`,
      headers: {
        'X-CLIENT-ID': 'api_user',
        'X-CLIENT-SECRET': 'api_secret'
      },
      data: {
        chain_id: networkId,
        address: tokenAddress,
        currency,
        timestamp: formatISO(new Date(timestamp)),
        include_token_info: true
      }
    })

    if (price.statusCode === 200) {
      return new TokenPriceDTO({
        ...price.data.price_data,
        token: price.data.token
      })
    }

    throw new Error('No price found')
  }
}

export { NetworkTokenPricingRepository }
