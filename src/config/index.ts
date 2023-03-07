import PortfolioHistoryServiceNonRetryableError from '../errors/PortfolioHistoryServiceNonRetryableError'
import ErrorCodes from '../errors/ErrorCodes'
import type CloudEnvironments from '../constants/CloudEnvironments'
import { singleton } from 'tsyringe'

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

  readonly env: CloudEnvironments

  readonly temporalConfig: ITemporalConfig

  public constructor () {
    this.port = parseInt(this.validateAndReturn('PORT', process.env.PORT), 10)

    this.env = this.validateAndReturn('ENV', process.env.NODE_ENV) as CloudEnvironments

    this.temporalConfig = {
      clusterAddress: this.validateAndReturn('TEMPORAL_CLUSTER_ADDRESS', process.env.TEMPORAL_CLUSTER_ADDRESS),
      clientCrt: this.validateAndReturn('TEMPORAL_CLIENT_CRT', process.env.TEMPORAL_CLIENT_CRT),
      clientKey: this.validateAndReturn('TEMPORAL_CLIENT_KEY', process.env.TEMPORAL_CLIENT_KEY),
      serverCrt: this.validateAndReturn('TEMPORAL_SERVER_CRT', process.env.TEMPORAL_SERVER_CRT)
    }
  }
}

export default Config
