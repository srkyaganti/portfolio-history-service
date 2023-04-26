// eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
import { AxiosError } from 'axios'
import { formatISO } from 'date-fns'
import {
  HttpClient,
  HttpMethod,
  type IHttpClient
} from '../../clients/HttpClient'
import Config from '../../config'
import { type CurrencyEnum } from '../../enums/Currency'
import { type IServiceConfig } from '../../interfaces/IServiceConfig'
import { CSLogger } from '../../logger/Logger'
import { type INetworkTokenPricingRepository } from './INetworkTokenPricingRepository'
import {
  type INetworkTokenPricingRequest,
  type INetworkTokenPricingResponse
} from './INetworkTokenPricingService'
import TokenPriceDTO from './TokenPriceDTO'

class NetworkTokenPricingRepository implements INetworkTokenPricingRepository {
  private readonly httpClient: IHttpClient
  private readonly config: IServiceConfig
  private readonly logger: CSLogger
  constructor() {
    this.httpClient = new HttpClient()
    this.config = new Config()
    this.logger = new CSLogger()
  }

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
        },
        config: {
          retryConfig: {
            maxRetries: 10
          }
        }
      })

      if (priceResponse.statusCode === 200) {
        console.log(JSON.stringify(priceResponse, null, 2))
        return new TokenPriceDTO({
          ...priceResponse.data.price_data,
          token: priceResponse.data.token
        })
      }
    } catch (error: AxiosError | any | unknown) {
      console.log(error)
      this.logger.error(
        `error in getPricingByNetworkIdTokenAddressTimestamp to fetch ${networkId} ${tokenAddress} nearest ${timestamp}:: ${error}`
      )
    }
    return null
  }
}

export { NetworkTokenPricingRepository }
