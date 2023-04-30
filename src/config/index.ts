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

  readonly multicallContractMap: Record<EthereumNetworksEnum, string>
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

  readonly TEMPORAL_DEFAULT_NAMESPACE: string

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
      ),
      clientCrt: this.validateAndReturn(
        'TEMPORAL_CLIENT_CRT',
        process.env.TEMPORAL_CLIENT_CRT
      ),
      clientKey: this.validateAndReturn(
        'TEMPORAL_CLIENT_KEY',
        process.env.TEMPORAL_CLIENT_KEY
      ),
      serverCrt: this.validateAndReturn(
        'TEMPORAL_SERVER_CRT',
        process.env.TEMPORAL_SERVER_CRT
      )
    }
    this.TEMPORAL_DEFAULT_NAMESPACE = this.validateAndReturn(
      'TEMPORAL_DEFAULT_NAMESPACE',
      process.env.TEMPORAL_DEFAULT_NAMESPACE
    )

    this.multicallContractMap = {
      [EthereumNetworksEnum.MAINNET]:
        '0x5Eb3fa2DFECdDe21C950813C665E9364fa609bD2',
      [EthereumNetworksEnum.POLYGON]:
        '0x504293610af571675991fb38e77c23103b9a4984',
      [EthereumNetworksEnum.BNB_CHAIN]:
        '0x2cC1971Ed2aB00BF83c9d800051Cfc2E409f865a',
      [EthereumNetworksEnum.AVALANCHE]:
        '0x2b14Cd0A35B08dED055F22f0173ffe23AaEB8967',
      [EthereumNetworksEnum.ARBITRUM]:
        '0x43B6CA5Bdf77eE13E6D4dDFbAE003b4e2A5d8F1F',
      [EthereumNetworksEnum.GNOSIS_CHAIN]:
        '0xD9258d391a8520754d6974A558a0d7Dd293D6f66',
      [EthereumNetworksEnum.OPTIMISM]:
        '0x616c8A1a3D8a10611286C60b30E60d0B03F835B8',
      [EthereumNetworksEnum.GOERLI]:
        '0xD9258d391a8520754d6974A558a0d7Dd293D6f66'
    }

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
        explorerUrl: this.validateAndReturn(
          'MAINNET_EXPLORER_URL',
          process.env.MAINNET_EXPLORER_URL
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
        explorerUrl: this.validateAndReturn(
          'GOERLI_EXPLORER_URL',
          process.env.GOERLI_EXPLORER_URL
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
        explorerUrl: this.validateAndReturn(
          'OPTIMISM_EXPLORER_URL',
          process.env.OPTIMISM_EXPLORER_URL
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
        explorerUrl: this.validateAndReturn(
          'BNB_CHAIN_EXPLORER_URL',
          process.env.BNB_CHAIN_EXPLORER_URL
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
        explorerUrl: this.validateAndReturn(
          'POLYGON_EXPLORER_URL',
          process.env.POLYGON_EXPLORER_URL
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
        explorerUrl: this.validateAndReturn(
          'GNOSIS_CHAIN_EXPLORER_URL',
          process.env.GNOSIS_CHAIN_EXPLORER_URL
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
        explorerUrl: this.validateAndReturn(
          'ARBITRUM_EXPLORER_URL',
          process.env.ARBITRUM_EXPLORER_URL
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
        explorerUrl: this.validateAndReturn(
          'AVALANCHE_EXPLORER_URL',
          process.env.AVALANCHE_EXPLORER_URL
        ),
        currency: {
          name: 'Avalanche',
          symbol: 'AVAX',
          decimals: 18,
          logoUrl:
            'https://assets.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png?1670992574'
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
      default:
        throw new Error(`Network with id ${networkId} not found`)
    }
  }
}

export default Config
