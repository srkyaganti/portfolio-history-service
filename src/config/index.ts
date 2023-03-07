import PortfolioHistoryServiceNonRetryableError from '../errors/PortfolioHistoryServiceNonRetryableError'
import ErrorCodes from '../errors/ErrorCodes'
import type CloudEnvironments from '../constants/CloudEnvironments'

interface ITemporalConfig {
  readonly clusterAddress: string
  readonly clientCrt: string
  readonly clientKey: string
  readonly serverCrt: string
}

class Config {
  private static readonly INVALID_VALUES = [undefined, null, '']
  private static instance: Config

  static validateAndReturn (key: string, value: string | undefined): string {
    if (Config.INVALID_VALUES.includes(value)) {
      throw new PortfolioHistoryServiceNonRetryableError(`Environment variable: ${key} not set`, ErrorCodes.ENVIRONMENT_VARIABLE_NOT_FOUND)
    }
    if (value === undefined || value === null || value === '') {
      throw new PortfolioHistoryServiceNonRetryableError('Environment variable not set', ErrorCodes.ENVIRONMENT_VARIABLE_NOT_FOUND)
    }

    return value
  }

  readonly port: number

  readonly env: CloudEnvironments

  readonly temporalConfig: ITemporalConfig

  private constructor () {
    this.port = parseInt(Config.validateAndReturn('PORT', process.env.PORT), 10)

    this.env = Config.validateAndReturn('ENV', process.env.NODE_ENV) as CloudEnvironments

    this.temporalConfig = {
      clusterAddress: Config.validateAndReturn('TEMPORAL_CLUSTER_ADDRESS', process.env.TEMPORAL_CLUSTER_ADDRESS),
      clientCrt: Config.validateAndReturn('TEMPORAL_CLIENT_CRT', process.env.TEMPORAL_CLIENT_CRT),
      clientKey: Config.validateAndReturn('TEMPORAL_CLIENT_KEY', process.env.TEMPORAL_CLIENT_KEY),
      serverCrt: Config.validateAndReturn('TEMPORAL_SERVER_CRT', process.env.TEMPORAL_SERVER_CRT)
    }
  }

  static getInstance (): Config {
    if (Config.instance === undefined) {
      Config.instance = new Config()
    }
    return Config.instance
  }
}

// const networkMapping = {
//   1: {
//     networkRpcUrl: process.env.MAINNET_RPC_URL,
//     multiCallContractAddress: '0x5Eb3fa2DFECdDe21C950813C665E9364fa609bD2'
//   },
//   137: {
//     networkRpcUrl: process.env.POLYGON_RPC_URL,
//     multiCallContractAddress: '0x504293610af571675991fb38e77c23103b9a4984'
//   },
//   56: {
//     networkRpcUrl: process.env.BNB_CHAIN_RPC_URL,
//     multiCallContractAddress: '0x2cC1971Ed2aB00BF83c9d800051Cfc2E409f865a'
//   },
//   43114: {
//     networkRpcUrl: process.env.AVALANCHE_RPC_URL,
//     multiCallContractAddress: '0x2b14Cd0A35B08dED055F22f0173ffe23AaEB8967'
//   },
//   42161: {
//     networkRpcUrl: process.env.ARBITRUM_RPC_URL,
//     multiCallContractAddress: '0x43B6CA5Bdf77eE13E6D4dDFbAE003b4e2A5d8F1F'
//   },
//   100: {
//     networkRpcUrl: process.env.GNOSIS_CHAIN_RPC_URL,
//     multiCallContractAddress: '0xD9258d391a8520754d6974A558a0d7Dd293D6f66'
//   },
//   10: {
//     networkRpcUrl: process.env.OPTIMISM_RPC_URL,
//     multiCallContractAddress: '0x616c8A1a3D8a10611286C60b30E60d0B03F835B8'
//   },
//   5: {
//     networkRpcUrl: process.env.GOERLI_RPC_URL,
//     multiCallContractAddress: '0xD9258d391a8520754d6974A558a0d7Dd293D6f66'
//   }
// } as Record<number, Record<string, string>>
//
// const config = {
//   env: process.env.NODE_ENV,
//   networks: networkMapping
// }
//
// export { config }

export default Config
