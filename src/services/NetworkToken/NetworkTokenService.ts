import { inject, injectable } from 'tsyringe'
import { NetworkTokenRepository } from '../../repositories/NetworkTokensRepository'
import type NetworkTokenDTO from './NetworkTokenDTO'

@injectable()
class NetworkTokenService {
  tokenRepository: NetworkTokenRepository
  constructor (@inject('INetworkTokenRepository') private readonly _NetworkTokenRepository: NetworkTokenRepository) {
    this.tokenRepository = _NetworkTokenRepository
  }

  async fetchTokensListFromCoinshiftCore (orgId?: string): Promise<NetworkTokenDTO[]> {
    return await this.tokenRepository.fetchTokens()
  }
}

export {
  NetworkTokenService
}
