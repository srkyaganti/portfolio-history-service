import { HttpClient, HttpMethod } from '../../clients/HttpClient'
import Config from '../../config'
import ErrorCodes from '../../errors/ErrorCodes'
import RetryableActivityError from '../../errors/RetryableActivityError'
import { type IServiceConfig } from '../../interfaces/IServiceConfig'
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
  private readonly logger: CSLogger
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
      this.logger.error(`NetworkTokenRepository.fetchTokens:: ${error}`)
      throw new RetryableActivityError(
        'Failed to fetch tokens',
        ErrorCodes.FAILED_TO_FETCH_TOKENS
      )
    }
  }
}

export { NetworkTokenRepository }

// "address": "0x4200000000000000000000000000000000000042",
// "chain_id": "10",
// "decimals": 18,
// "logo_url": "https://assets.coingecko.com/coins/images/25244/large/Optimism.png?1660904599",
// "name": "OPTIMISM",
// "symbol": "OP",
// "token_type": "ERC20"
