import { HttpClient, HttpMethod } from '../../clients/HttpClient'
import Config from '../../config'
import ErrorCodes from '../../errors/ErrorCodes'
import RetryableActivityError from '../../errors/RetryableActivityError'
import { type IServiceConfig } from '../../interfaces/IServiceConfig'
import { type ILogger } from '../../logger/ILogger'
import { CSLogger } from '../../logger/Logger'
import {
  type ICoinshiftCoreNetworkTokenRequest,
  type ICoinshiftCoreNetworkTokenResponse,
  type INetworkToken,
  type INetworkTokenRepository
} from './INetworkTokenRepository'

class NetworkTokenRepository implements INetworkTokenRepository {
  private readonly httpClient: HttpClient
  private readonly config: IServiceConfig
  private readonly logger: ILogger
  constructor() {
    this.httpClient = new HttpClient()
    this.config = new Config()
    this.logger = new CSLogger()
  }

  async fetchTokens(networkId: string): Promise<INetworkToken[]> {
    try {
      const tokenApiResponse = await this.httpClient.call<
        ICoinshiftCoreNetworkTokenRequest,
        ICoinshiftCoreNetworkTokenResponse
      >({
        method: HttpMethod.GET,
        url: `${this.config.coinshiftCoreAPIBaseUrl}/tokens/active`,
        headers: {
          'x-client-id': this.config.COINSHFIT_CORE_API_ID,
          'x-client-secret': this.config.COINSHIFT_CORE_API_SECRET
        },
        data: {
          networkId
        },
        config: {
          retryConfig: {
            maxRetries: 2
          }
        }
      })
      return tokenApiResponse.data.data.map(
        ({
          address,
          name,
          symbol,
          tokenType,
          decimal,
          networkId: chainId,
          logoUrl
        }) => ({
          address,
          decimals: decimal,
          name,
          networkId: chainId,
          symbol,
          tokenType,
          logoUrl
        })
      )
    } catch (error) {
      this.logger.error(error, `NetworkTokenRepository.fetchTokens:: `)
      throw new RetryableActivityError(
        'Failed to fetch tokens',
        ErrorCodes.FAILED_TO_FETCH_TOKENS
      )
    }
  }
}

export { NetworkTokenRepository }
