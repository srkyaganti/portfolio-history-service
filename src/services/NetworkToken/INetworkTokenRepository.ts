interface INetworkTokenRepository {
  fetchTokens: (networkId: string) => Promise<string[]>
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

export type { INetworkTokenRepository, INetworkToken, IRequestToken }
