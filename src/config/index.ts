import { singleton } from 'tsyringe'
import type CloudEnvironmentsEnum from '../enums/CloudEnvironments'
import EthereumNetworksEnum from '../enums/EthereumNetworks'
import ErrorCodes from '../errors/ErrorCodes'
import PortfolioHistoryServiceNonRetryableError from '../errors/PortfolioHistoryServiceNonRetryableError'
import type IEthereumNetworkConfig from '../interfaces/IEvmNetworkConfig'

interface ITemporalConfig {
  readonly clusterAddress: string
  readonly clientCrt: string
  readonly clientKey: string
  readonly serverCrt: string
}

@singleton()
class Config {
  private readonly INVALID_VALUES = [undefined, null, '']

  private validateAndReturn (key: string, value: string | undefined): string {
    if (this.INVALID_VALUES.includes(value)) {
      throw new PortfolioHistoryServiceNonRetryableError(`Environment variable: ${key} not set`, ErrorCodes.ENVIRONMENT_VARIABLE_NOT_FOUND)
    }

    return value as string
  }

  readonly port: number

  readonly env: CloudEnvironmentsEnum

  readonly temporalConfig: ITemporalConfig

  readonly evmNetworkConfig: Record<EthereumNetworksEnum, IEthereumNetworkConfig>

  public constructor () {
    this.port = parseInt(this.validateAndReturn('PORT', process.env.PORT), 10)

    this.env = this.validateAndReturn('ENV', process.env.NODE_ENV) as CloudEnvironmentsEnum

    this.temporalConfig = {
      clusterAddress: this.validateAndReturn('TEMPORAL_CLUSTER_ADDRESS', process.env.TEMPORAL_CLUSTER_ADDRESS),
      clientCrt: this.validateAndReturn('TEMPORAL_CLIENT_CRT', process.env.TEMPORAL_CLIENT_CRT),
      clientKey: this.validateAndReturn('TEMPORAL_CLIENT_KEY', process.env.TEMPORAL_CLIENT_KEY),
      serverCrt: this.validateAndReturn('TEMPORAL_SERVER_CRT', process.env.TEMPORAL_SERVER_CRT)
    }

    this.evmNetworkConfig = {
      [EthereumNetworksEnum.MAINNET]: {
        name: 'mainnet',
        networkId: '1',
        rpcUrl: this.validateAndReturn('MAINNET_RPC_URL', process.env.MAINNET_RPC_URL),
        wsUrl: this.validateAndReturn('MAINNET_WS_URL', process.env.MAINNET_WS_URL),
        explorerUrl: this.validateAndReturn('MAINNET_EXPLORER_URL', process.env.MAINNET_EXPLORER_URL),
        currency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18,
          logoUrl: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png?1595348880'
        }
      },
      [EthereumNetworksEnum.GOERLI]: {
        name: 'goerli',
        networkId: '5',
        rpcUrl: this.validateAndReturn('GOERLI_RPC_URL', process.env.GOERLI_RPC_URL),
        wsUrl: this.validateAndReturn('GOERLI_WS_URL', process.env.GOERLI_WS_URL),
        explorerUrl: this.validateAndReturn('GOERLI_EXPLORER_URL', process.env.GOERLI_EXPLORER_URL),
        currency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18,
          logoUrl: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png?1595348880'
        }
      },
      [EthereumNetworksEnum.OPTIMISM]: {
        name: 'optimism',
        networkId: '10',
        rpcUrl: this.validateAndReturn('OPTIMISM_RPC_URL', process.env.OPTIMISM_RPC_URL),
        wsUrl: this.validateAndReturn('OPTIMISM_WS_URL', process.env.OPTIMISM_WS_URL),
        explorerUrl: this.validateAndReturn('OPTIMISM_EXPLORER_URL', process.env.OPTIMISM_EXPLORER_URL),
        currency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18,
          logoUrl: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png?1595348880'
        }
      },
      [EthereumNetworksEnum.BNB_CHAIN]: {
        name: 'bnb_chain',
        networkId: '56',
        rpcUrl: this.validateAndReturn('BNB_CHAIN_RPC_URL', process.env.BNB_CHAIN_RPC_URL),
        wsUrl: this.validateAndReturn('BNB_CHAIN_WS_URL', process.env.BNB_CHAIN_WS_URL),
        explorerUrl: this.validateAndReturn('BNB_CHAIN_EXPLORER_URL', process.env.BNB_CHAIN_EXPLORER_URL),
        currency: {
          name: 'Binance Coin',
          symbol: 'BNB',
          decimals: 18,
          logoUrl: 'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png?1644979850'
        }
      },
      [EthereumNetworksEnum.POLYGON]: {
        name: 'polygon',
        networkId: '137',
        rpcUrl: this.validateAndReturn('POLYGON_RPC_URL', process.env.POLYGON_RPC_URL),
        wsUrl: this.validateAndReturn('POLYGON_WS_URL', process.env.POLYGON_WS_URL),
        explorerUrl: this.validateAndReturn('POLYGON_EXPLORER_URL', process.env.POLYGON_EXPLORER_URL),
        currency: {
          name: 'Matic',
          symbol: 'MATIC',
          decimals: 18,
          logoUrl: 'https://assets.coingecko.com/coins/images/4713/small/matic-token-icon.png?1624446912'
        }
      },
      [EthereumNetworksEnum.GNOSIS_CHAIN]: {
        name: 'gnosis_chain',
        networkId: '100',
        rpcUrl: this.validateAndReturn('GNOSIS_CHAIN_RPC_URL', process.env.GNOSIS_CHAIN_RPC_URL),
        wsUrl: this.validateAndReturn('GNOSIS_CHAIN_WS_URL', process.env.GNOSIS_CHAIN_WS_URL),
        explorerUrl: this.validateAndReturn('GNOSIS_CHAIN_EXPLORER_URL', process.env.GNOSIS_CHAIN_EXPLORER_URL),
        currency: {
          name: 'XDAI',
          symbol: 'XDAI',
          decimals: 18,
          logoUrl: 'https://assets.coingecko.com/coins/images/11062/small/Identity-Primary-DarkBG.png?1638372986'
        }
      },
      [EthereumNetworksEnum.ARBITRUM]: {
        name: 'arbitrum',
        networkId: '42161',
        rpcUrl: this.validateAndReturn('ARBITRUM_RPC_URL', process.env.ARBITRUM_RPC_URL),
        wsUrl: this.validateAndReturn('ARBITRUM_WS_URL', process.env.ARBITRUM_WS_URL),
        explorerUrl: this.validateAndReturn('ARBITRUM_EXPLORER_URL', process.env.ARBITRUM_EXPLORER_URL),
        currency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18,
          logoUrl: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png?1595348880'
        }
      },
      [EthereumNetworksEnum.AVALANCHE]: {
        name: 'avalanche',
        networkId: '43114',
        rpcUrl: this.validateAndReturn('AVALANCHE_RPC_URL', process.env.AVALANCHE_RPC_URL),
        wsUrl: this.validateAndReturn('AVALANCHE_WS_URL', process.env.AVALANCHE_WS_URL),
        explorerUrl: this.validateAndReturn('AVALANCHE_EXPLORER_URL', process.env.AVALANCHE_EXPLORER_URL),
        currency: {
          name: 'Avalanche',
          symbol: 'AVAX',
          decimals: 18,
          logoUrl: 'https://assets.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png?1670992574'
        }
      }
    }
  }
}

export default Config
