import type IEvmNetworkCurrency from './IEvmNetworkCurrency'

interface IEthereumNetworkConfig {
  name: string
  networkId: string
  rpcUrl: string
  wsUrl: string
  currency: IEvmNetworkCurrency
}

export type { IEthereumNetworkConfig }
