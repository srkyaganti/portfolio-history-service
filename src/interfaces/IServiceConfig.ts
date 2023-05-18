import { type IEthereumNetworkConfig } from '../config/IEvmNetworkConfig'
import { type CloudEnvironmentsEnum } from '../enums/CloudEnvironments'
import { type EthereumNetworksEnum } from '../enums/EthereumNetworks'

interface ITemporalConfig {
  readonly clusterAddress: string
}

interface IServiceConfig {
  readonly port: number
  readonly env: CloudEnvironmentsEnum
  readonly allowedCloudEnvs: CloudEnvironmentsEnum[]
  readonly temporalConfig: ITemporalConfig
  readonly evmNetworkConfig: Record<
    EthereumNetworksEnum,
    IEthereumNetworkConfig
  >
  readonly multicallContractMap: Record<EthereumNetworksEnum, string>
  readonly coinshiftPricingAPIBaseUrl: string
  readonly coinshiftCoreAPIBaseUrl: string

  readonly AWS_REGION: string
  readonly AWS_ACCESS_KEY_ID: string
  readonly AWS_SECRET_ACCESS_KEY: string

  readonly COINSHIFT_PRICING_API_SECRET: string
  readonly COINSHIFT_PRICING_API_ID: string

  readonly COINSHIFT_CORE_API_SECRET: string
  readonly COINSHFIT_CORE_API_ID: string

  readonly AWS_PORTFOLIO_HISTORY_BUCKET_NAME: string

  readonly AWS_PORTFOLIO_HISTORY_DIRECTORY_PATH: string

  readonly TEMPORAL_DEFAULT_NAMESPACE: string
  readonly TEMPORAL_DEFAULT_TASK_QUEUE: string
  readonly TEMPORAL_CONCURRENT_ACTIVITIES: string

  readonly PRICING_REQUEST_CHUNK_SIZE: string
  readonly MULTICALL_REQUEST_CHUNK_SIZE: string

  getNetworkEnumFromId: (networkId: string) => EthereumNetworksEnum
}

export { type IServiceConfig, type ITemporalConfig }
