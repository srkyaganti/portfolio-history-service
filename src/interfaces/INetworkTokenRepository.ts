import type NetworkTokenDTO from '../services/NetworkToken/NetworkTokenDTO'
interface INetworkTokenRepository {
  fetchTokens: () => Promise<NetworkTokenDTO[]>
}

export type {
  INetworkTokenRepository
}
