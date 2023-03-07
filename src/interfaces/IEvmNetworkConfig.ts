import type IEvmNetworkCurrency from './IEvmNetworkCurrency'

interface IEthereumNetworkConfig {
  name: string
  networkId: number
  rpcUrl: string
  wsUrl: string
  explorerUrl: string

  currency: IEvmNetworkCurrency
}

export default IEthereumNetworkConfig
