// eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
import {AxiosError} from 'axios'
import {formatISO} from 'date-fns'
import {BackOffStrategy, HttpClient, HttpMethod, type IHttpClient} from '../../clients/HttpClient'
import Config from '../../config'
import {type CurrencyEnum} from '../../enums/Currency'
import {type IServiceConfig} from '../../interfaces/IServiceConfig'
import {type ILogger} from '../../logger/ILogger'
import {CSLogger} from '../../logger/Logger'
import {type INetworkTokenPricingRepository} from './INetworkTokenPricingRepository'
import {type INetworkTokenPricingRequest, type INetworkTokenPricingResponse} from './INetworkTokenPricingService'
import TokenPriceDTO from './TokenPriceDTO'

class NetworkTokenPricingRepository implements INetworkTokenPricingRepository {
  private readonly httpClient: IHttpClient
  private readonly config: IServiceConfig
  private readonly logger: ILogger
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
          'X-CLIENT-ID': this.config.COINSHIFT_PRICING_API_ID,
          'X-CLIENT-SECRET': this.config.COINSHIFT_PRICING_API_SECRET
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
            maxRetries: 10,
            backOffStrategy: BackOffStrategy.LINEAR,
            backoffCoefficient: 3
          }
        }
      })

      if (priceResponse.statusCode === 200) {
        return new TokenPriceDTO({
          ...priceResponse.data.price_data,
          token: priceResponse.data.token
        })
      }
    } catch (error: AxiosError | any | unknown) {
      this.logger.error(
        error,
        `error in getPricingByNetworkIdTokenAddressTimestamp to fetch networkId: ${networkId} tokenAddress: ${tokenAddress} nearest ${timestamp}::`
      )
    }
    return null
  }
}

export { NetworkTokenPricingRepository }
