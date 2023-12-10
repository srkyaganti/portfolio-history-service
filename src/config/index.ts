import { CloudEnvironmentsEnum } from '../enums/CloudEnvironments'
import { EthereumNetworksEnum } from '../enums/EthereumNetworks'
import ErrorCodes from '../errors/ErrorCodes'
import PortfolioHistoryServiceNonRetryableError from '../errors/PortfolioHistoryServiceNonRetryableError'
import {
  type IServiceConfig,
  type ITemporalConfig
} from '../interfaces/IServiceConfig'
import { type IEthereumNetworkConfig } from './IEvmNetworkConfig'

class Config implements IServiceConfig {
  private readonly INVALID_VALUES = [undefined, null, '']

  readonly port: number
  readonly env: CloudEnvironmentsEnum
  readonly allowedCloudEnvs: CloudEnvironmentsEnum[] = [
    CloudEnvironmentsEnum.STAGING,
    CloudEnvironmentsEnum.PRODUCTION
  ]

  readonly temporalConfig: ITemporalConfig
  readonly evmNetworkConfig: Record<
    EthereumNetworksEnum,
    IEthereumNetworkConfig
  >

  readonly coinshiftPricingAPIBaseUrl: string
  readonly coinshiftCoreAPIBaseUrl: string

  readonly COINSHIFT_PRICING_API_SECRET: string
  readonly COINSHIFT_PRICING_API_ID: string

  readonly COINSHIFT_CORE_API_SECRET: string
  readonly COINSHFIT_CORE_API_ID: string

  readonly AWS_REGION: string
  readonly AWS_ACCESS_KEY_ID: string
  readonly AWS_SECRET_ACCESS_KEY: string
  readonly AWS_PORTFOLIO_HISTORY_BUCKET_NAME: string
  readonly AWS_PORTFOLIO_HISTORY_DIRECTORY_PATH: string

  readonly PRICING_REQUEST_CHUNK_SIZE: string
  readonly MULTICALL_REQUEST_CHUNK_SIZE: string

  readonly TEMPORAL_DEFAULT_NAMESPACE: string
  readonly TEMPORAL_DEFAULT_TASK_QUEUE: string
  readonly TEMPORAL_CONCURRENT_ACTIVITIES: string
  readonly TEMPORAL_WORKER_COUNT: number

  readonly chunkConfiguration: {
    readonly chunkSize: number
    readonly chunkInterval: number
  }

  private validateAndReturn(key: string, value: string | undefined): string {
    if (this.INVALID_VALUES.includes(value)) {
      throw new PortfolioHistoryServiceNonRetryableError(
        `Environment variable: ${key} not set`,
        ErrorCodes.ENVIRONMENT_VARIABLE_NOT_FOUND
      )
    }

    return value as string
  }

  private getDirectoryPath(env: string): string {
    return env.toLowerCase()
  }

  public constructor() {
    this.port = parseInt(this.validateAndReturn('PORT', process.env.PORT), 10)

    this.env = this.validateAndReturn(
      'ENV',
      process.env.NODE_ENV
    ) as CloudEnvironmentsEnum
    this.coinshiftPricingAPIBaseUrl = this.validateAndReturn(
      'COINSHIFT_PRICING_API_BASE_URL',
      process.env.COINSHIFT_PRICING_API_BASE_URL
    )

    this.coinshiftCoreAPIBaseUrl = this.validateAndReturn(
      'COINSHIFT_CORE_BASE_URL',
      process.env.COINSHIFT_CORE_BASE_URL
    )

    this.COINSHIFT_PRICING_API_SECRET = this.validateAndReturn(
      'COINSHIFT_PRICING_API_SECRET',
      process.env.COINSHIFT_PRICING_API_SECRET
    )

    this.COINSHIFT_PRICING_API_ID = this.validateAndReturn(
      'COINSHIFT_PRICING_API_ID',
      process.env.COINSHIFT_PRICING_API_ID
    )

    this.COINSHIFT_CORE_API_SECRET = this.validateAndReturn(
      'COINSHIFT_CORE_API_SECRET',
      process.env.COINSHIFT_CORE_API_SECRET
    )

    this.COINSHFIT_CORE_API_ID = this.validateAndReturn(
      'COINSHFIT_CORE_API_ID',
      process.env.COINSHFIT_CORE_API_ID
    )

    this.AWS_ACCESS_KEY_ID = this.validateAndReturn(
      'AWS_ACCESS_KEY_ID',
      process.env.AWS_ACCESS_KEY_ID
    )
    this.AWS_SECRET_ACCESS_KEY = this.validateAndReturn(
      'AWS_SECRET_ACCESS_KEY',
      process.env.AWS_SECRET_ACCESS_KEY
    )
    this.AWS_REGION = this.validateAndReturn(
      'AWS_REGION',
      process.env.AWS_REGION
    )
    this.AWS_PORTFOLIO_HISTORY_BUCKET_NAME = this.validateAndReturn(
      'AWS_PORTFOLIO_HISTORY_BUCKET_NAME',
      process.env.AWS_PORTFOLIO_HISTORY_BUCKET_NAME
    )

    this.AWS_PORTFOLIO_HISTORY_DIRECTORY_PATH = this.getDirectoryPath(this.env)

    this.temporalConfig = {
      clusterAddress: this.validateAndReturn(
        'TEMPORAL_CLUSTER_ADDRESS',
        process.env.TEMPORAL_CLUSTER_ADDRESS
      )
    }
    this.TEMPORAL_DEFAULT_NAMESPACE = this.validateAndReturn(
      'TEMPORAL_DEFAULT_NAMESPACE',
      process.env.TEMPORAL_DEFAULT_NAMESPACE
    )

    this.TEMPORAL_DEFAULT_TASK_QUEUE = this.validateAndReturn(
      'TEMPORAL_DEFAULT_TASK_QUEUE',
      process.env.TEMPORAL_DEFAULT_TASK_QUEUE
    )

    this.TEMPORAL_CONCURRENT_ACTIVITIES = this.validateAndReturn(
      'TEMPORAL_CONCURRENT_ACTIVITIES',
      process.env.TEMPORAL_CONCURRENT_ACTIVITIES
    )

    this.TEMPORAL_WORKER_COUNT = parseInt(
      this.validateAndReturn(
        'TEMPORAL_WORKER_COUNT',
        process.env.TEMPORAL_WORKER_COUNT
      ),
      10
    )

    this.PRICING_REQUEST_CHUNK_SIZE = this.validateAndReturn(
      'PRICING_REQUEST_CHUNK_SIZE',
      process.env.PRICING_REQUEST_CHUNK_SIZE
    )
    this.MULTICALL_REQUEST_CHUNK_SIZE = this.validateAndReturn(
      'MULTICALL_REQUEST_CHUNK_SIZE',
      process.env.MULTICALL_REQUEST_CHUNK_SIZE
    )

    this.evmNetworkConfig = {
      [EthereumNetworksEnum.MAINNET]: {
        name: 'mainnet',
        networkId: '1',
        rpcUrl: this.validateAndReturn(
          'MAINNET_RPC_URL',
          process.env.MAINNET_RPC_URL
        ),
        wsUrl: this.validateAndReturn(
          'MAINNET_WS_URL',
          process.env.MAINNET_WS_URL
        ),
        currency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/279/small/ethereum.png?1595348880'
        }
      },
      [EthereumNetworksEnum.GOERLI]: {
        name: 'goerli',
        networkId: '5',
        rpcUrl: this.validateAndReturn(
          'GOERLI_RPC_URL',
          process.env.GOERLI_RPC_URL
        ),
        wsUrl: this.validateAndReturn(
          'GOERLI_WS_URL',
          process.env.GOERLI_WS_URL
        ),
        currency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/279/small/ethereum.png?1595348880'
        }
      },
      [EthereumNetworksEnum.OPTIMISM]: {
        name: 'optimism',
        networkId: '10',
        rpcUrl: this.validateAndReturn(
          'OPTIMISM_RPC_URL',
          process.env.OPTIMISM_RPC_URL
        ),
        wsUrl: this.validateAndReturn(
          'OPTIMISM_WS_URL',
          process.env.OPTIMISM_WS_URL
        ),
        currency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/279/small/ethereum.png?1595348880'
        }
      },
      [EthereumNetworksEnum.BNB_CHAIN]: {
        name: 'bnb_chain',
        networkId: '56',
        rpcUrl: this.validateAndReturn(
          'BNB_CHAIN_RPC_URL',
          process.env.BNB_CHAIN_RPC_URL
        ),
        wsUrl: this.validateAndReturn(
          'BNB_CHAIN_WS_URL',
          process.env.BNB_CHAIN_WS_URL
        ),
        currency: {
          name: 'Binance Coin',
          symbol: 'BNB',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png?1644979850'
        }
      },
      [EthereumNetworksEnum.POLYGON]: {
        name: 'polygon',
        networkId: '137',
        rpcUrl: this.validateAndReturn(
          'POLYGON_RPC_URL',
          process.env.POLYGON_RPC_URL
        ),
        wsUrl: this.validateAndReturn(
          'POLYGON_WS_URL',
          process.env.POLYGON_WS_URL
        ),
        currency: {
          name: 'Matic',
          symbol: 'MATIC',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/4713/small/matic-token-icon.png?1624446912'
        }
      },
      [EthereumNetworksEnum.GNOSIS_CHAIN]: {
        name: 'gnosis_chain',
        networkId: '100',
        rpcUrl: this.validateAndReturn(
          'GNOSIS_CHAIN_RPC_URL',
          process.env.GNOSIS_CHAIN_RPC_URL
        ),
        wsUrl: this.validateAndReturn(
          'GNOSIS_CHAIN_WS_URL',
          process.env.GNOSIS_CHAIN_WS_URL
        ),
        currency: {
          name: 'XDAI',
          symbol: 'XDAI',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/11062/small/Identity-Primary-DarkBG.png?1638372986'
        }
      },
      [EthereumNetworksEnum.ARBITRUM]: {
        name: 'arbitrum',
        networkId: '42161',
        rpcUrl: this.validateAndReturn(
          'ARBITRUM_RPC_URL',
          process.env.ARBITRUM_RPC_URL
        ),
        wsUrl: this.validateAndReturn(
          'ARBITRUM_WS_URL',
          process.env.ARBITRUM_WS_URL
        ),
        currency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/279/small/ethereum.png?1595348880'
        }
      },
      [EthereumNetworksEnum.AVALANCHE]: {
        name: 'avalanche',
        networkId: '43114',
        rpcUrl: this.validateAndReturn(
          'AVALANCHE_RPC_URL',
          process.env.AVALANCHE_RPC_URL
        ),
        wsUrl: this.validateAndReturn(
          'AVALANCHE_WS_URL',
          process.env.AVALANCHE_WS_URL
        ),
        currency: {
          name: 'Avalanche',
          symbol: 'AVAX',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png?1670992574'
        }
      },
      [EthereumNetworksEnum.BASE]: {
        name: 'base',
        networkId: '8453',
        rpcUrl: this.validateAndReturn(
          'BASE_RPC_URL',
          process.env.BASE_RPC_URL
        ),
        wsUrl: this.validateAndReturn('BASE_WS_URL', process.env.BASE_WS_URL),
        currency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/279/small/ethereum.png?1595348880'
        }
      },
      [EthereumNetworksEnum.POLYGON_ZK]: {
        name: 'polygon_zk',
        networkId: '1101',
        rpcUrl: this.validateAndReturn(
          'POLYGON_ZKEVM_RPC_URL',
          process.env.POLYGON_ZKEVM_RPC_URL
        ),
        wsUrl: this.validateAndReturn(
          'POLYGON_ZKEVM_WS_URL',
          process.env.POLYGON_ZKEVM_WS_URL
        ),
        currency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/279/small/ethereum.png?1595348880'
        }
      },
      [EthereumNetworksEnum.CELO]: {
        name: 'celo',
        networkId: '42220',
        rpcUrl: this.validateAndReturn(
            'CELO_RPC_URL',
            process.env.CELO_RPC_URL
        ),
        wsUrl: this.validateAndReturn(
            'CELO_WS_URL',
            process.env.CELO_WS_URL
        ),
        currency: {
          name: 'Celo',
          symbol: 'CELO',
          decimals: 18,
          logoUrl:
              'https://assets.coingecko.com/coins/images/11090/small/InjXBNx9_400x400.jpg?1696511031'
        }
      }
    }
  }

  getNetworkEnumFromId = (networkId: string): EthereumNetworksEnum => {
    switch (networkId) {
      case '1':
        return EthereumNetworksEnum.MAINNET
      case '5':
        return EthereumNetworksEnum.GOERLI
      case '10':
        return EthereumNetworksEnum.OPTIMISM
      case '56':
        return EthereumNetworksEnum.BNB_CHAIN
      case '100':
        return EthereumNetworksEnum.GNOSIS_CHAIN
      case '137':
        return EthereumNetworksEnum.POLYGON
      case '42161':
        return EthereumNetworksEnum.ARBITRUM
      case '43114':
        return EthereumNetworksEnum.AVALANCHE
      case '8453':
        return EthereumNetworksEnum.BASE
      case '1101':
        return EthereumNetworksEnum.POLYGON_ZK
      case '42220':
        return EthereumNetworksEnum.CELO
      default:
        throw new Error(`Network with id ${networkId} not found`)
    }
  }
}

export default Config
