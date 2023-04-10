import type NetworkTokenDTO from '../services/NetworkToken/NetworkTokenDTO'
interface INetworkTokenRepository {
  fetchTokens: () => Promise<NetworkTokenDTO[]>
}

interface IRequestToken {
  address: string
  networkId: string
}

interface INetworkToken {
  address: string
  decimals?: number
  symbol: string
}

export type {
  INetworkTokenRepository,
  INetworkToken,
  IRequestToken
}
