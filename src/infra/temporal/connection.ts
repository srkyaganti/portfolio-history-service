import { NativeConnection, type NativeConnectionOptions } from '@temporalio/worker'
import { Connection, type ConnectionOptions } from '@temporalio/client'
import PortfolioHistoryServiceNonRetryableError from '../../errors/PortfolioHistoryServiceNonRetryableError'
import ErrorCodes from '../../errors/ErrorCodes'
import TemporalConnectionTypes from '../../enums/TemporalConnectionTypes'
import Config from '../../config'

class TemporalConnectionManager {
  private static instance: TemporalConnectionManager

  private readonly connectionOptions: NativeConnectionOptions | ConnectionOptions

  private constructor () {
    const config = Config.getInstance()

    const clientCrt: Buffer = Buffer.from(config.temporalConfig.clientCrt, 'utf8')
    const clientKey: Buffer = Buffer.from(config.temporalConfig.clientKey, 'utf8')
    const serverCaCrt: Buffer = Buffer.from(config.temporalConfig.serverCrt, 'utf8')

    this.connectionOptions = {
      address: config.temporalConfig.clusterAddress,
      tls: {
        clientCertPair: {
          crt: clientCrt,
          key: clientKey
        },
        serverRootCACertificate: serverCaCrt
      }
    }
  }

  static getInstance (): TemporalConnectionManager {
    if (TemporalConnectionManager.instance === undefined) {
      TemporalConnectionManager.instance = new TemporalConnectionManager()
    }
    return TemporalConnectionManager.instance
  }

  public async getConnection (input: TemporalConnectionTypes): Promise<NativeConnection | Connection> {
    switch (input) {
      case TemporalConnectionTypes.NATIVE:
        return await NativeConnection.connect(this.connectionOptions as NativeConnectionOptions)
      case TemporalConnectionTypes.DEFAULT:
        return await Connection.connect(this.connectionOptions as ConnectionOptions)
      default:
        throw new PortfolioHistoryServiceNonRetryableError('Invalid connection type', ErrorCodes.INVALID_TEMPORAL_CONNECTION_TYPE)
    }
  }
}

export default TemporalConnectionManager
