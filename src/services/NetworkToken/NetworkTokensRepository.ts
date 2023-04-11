import { inject, injectable, singleton } from 'tsyringe'
import { type HttpClient } from '../../clients/HttpClient'
import tokensList from '../../constants/TokensList.json'
import { type INetworkTokenRepository } from '../../interfaces/INetworkTokenRepository'

@singleton()
@injectable()
class NetworkTokenRepository implements INetworkTokenRepository {
  private readonly httpClient: HttpClient

  constructor(@inject('IHttpClient') _httpClient: HttpClient) {
    this.httpClient = _httpClient
  }

  async fetchTokens(networkId: string): Promise<string[]> {
    // TODO: replace with real API call
    return tokensList
      .filter(({ networkId: tokenNetworkId }) => tokenNetworkId === networkId)
      .map(({ address }) => address)
  }
}

export { NetworkTokenRepository }
