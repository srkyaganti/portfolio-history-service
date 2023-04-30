import { type INetworkToken } from './INetworkTokenRepository'
import { type INetworkTokenService } from './INetworkTokenService'
import { NetworkTokenRepository } from './NetworkTokensRepository'

class NetworkTokenService implements INetworkTokenService {
  private readonly tokenRepository: NetworkTokenRepository
  constructor() {
    this.tokenRepository = new NetworkTokenRepository()
  }

  async fetchTokensList(
    networkId: string,
    tenantId?: string
  ): Promise<INetworkToken[]> {
    return await this.tokenRepository.fetchTokens(networkId)
  }
}

export { NetworkTokenService }
