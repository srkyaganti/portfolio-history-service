import { inject, injectable, singleton } from 'tsyringe'
import { type HttpClient } from '../clients/HttpClient'
import tokensList from '../constants/TokensList.json'
import { type INetworkTokenRepository } from '../interfaces/INetworkTokenRepository'
import NetworkTokenDTO from '../services/NetworkToken/NetworkTokenDTO'

@singleton()
@injectable()
class NetworkTokenRepository implements INetworkTokenRepository {
  private readonly httpClient: HttpClient

  constructor (@inject('IHttpClient') _httpClient: HttpClient) {
    this.httpClient = _httpClient
  }

  async fetchTokens (): Promise<NetworkTokenDTO[]> {
    // TODO: replace with real API call

    return (tokensList).map((token) => new NetworkTokenDTO(token))
  }
}

export { NetworkTokenRepository }
