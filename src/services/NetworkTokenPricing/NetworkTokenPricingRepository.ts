import { AxiosError } from 'axios'
import { formatISO } from 'date-fns'
import { inject, injectable, singleton } from 'tsyringe'
import { HttpMethod, IHttpClient } from '../../clients/HttpClient'
import { type CurrencyEnum } from '../../enums/Currency'
import { IServiceConfig } from '../../interfaces/IServiceConfig'
import { type INetworkTokenPricingRepository } from './INetworkTokenPricingRepository'
import {
  type INetworkTokenPricingRequest,
  type INetworkTokenPricingResponse
} from './INetworkTokenPricingService'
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
  ): Promise<TokenPriceDTO | null> {
    try {
      const priceResponse = await this.httpClient.call<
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

      if (priceResponse.statusCode === 200) {
        return new TokenPriceDTO({
          ...priceResponse.data.price_data,
          token: priceResponse.data.token
        })
      }
    } catch (error: AxiosError | any | unknown) {
      if (error instanceof AxiosError) {
        if (error.response !== null) {
          console.log(error.response)
        }
      }
      console.log('getPricingByNetworkIdTokenAddressTimestamp')
      console.log({ error })
    }
    return null
  }
}

export { NetworkTokenPricingRepository }
