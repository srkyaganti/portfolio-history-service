import type NetworkTokenDTO from '../services/NetworkToken/NetworkTokenDTO'
interface INetworkTokenRepository {
  fetchTokens: () => Promise<NetworkTokenDTO[]>
}

interface INetworkToken {
  address: string
  decimals?: number
  symbol: string
}

export type {
  INetworkTokenRepository,
  INetworkToken
}
