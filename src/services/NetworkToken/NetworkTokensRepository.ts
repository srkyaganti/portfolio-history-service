import { HttpClient } from '../../clients/HttpClient'
import tokensList from '../../constants/TokensList.json'
import { type INetworkTokenRepository } from './INetworkTokenRepository'

class NetworkTokenRepository implements INetworkTokenRepository {
  private readonly httpClient: HttpClient

  constructor() {
    this.httpClient = new HttpClient()
  }

  async fetchTokens(networkId: string): Promise<string[]> {
    // TODO: replace with real API call
    return tokensList
      .filter(
        ({ networkId: tokenNetworkId, isActive }) =>
          tokenNetworkId === networkId && isActive
      )
      .map(({ address }) => address)
  }
}

export { NetworkTokenRepository }
