import { inject, injectable } from 'tsyringe'
import { type INetworkTokenService } from '../../interfaces/INetworkTokenService'
import type NetworkTokenDTO from './NetworkTokenDTO'
import { NetworkTokenRepository } from './NetworkTokensRepository'

@injectable()
class NetworkTokenService implements INetworkTokenService {
  tokenRepository: NetworkTokenRepository
  constructor (@inject('INetworkTokenRepository') private readonly _NetworkTokenRepository: NetworkTokenRepository) {
    this.tokenRepository = _NetworkTokenRepository
  }

  async fetchTokensList (tenantId?: string): Promise<NetworkTokenDTO[]> {
    return await this.tokenRepository.fetchTokens()
  }
}

export {
  NetworkTokenService
}
