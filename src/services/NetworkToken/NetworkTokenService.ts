import { inject, injectable } from 'tsyringe'
import { type INetworkTokenService } from '../../interfaces/INetworkTokenService'
import { NetworkTokenRepository } from './NetworkTokensRepository'

@injectable()
class NetworkTokenService implements INetworkTokenService {
  tokenRepository: NetworkTokenRepository
  constructor(
    @inject('INetworkTokenRepository')
    private readonly _NetworkTokenRepository: NetworkTokenRepository
  ) {
    this.tokenRepository = _NetworkTokenRepository
  }

  async fetchTokensList(
    networkId: string,
    tenantId?: string
  ): Promise<string[]> {
    return await this.tokenRepository.fetchTokens(networkId)
  }
}

export { NetworkTokenService }
