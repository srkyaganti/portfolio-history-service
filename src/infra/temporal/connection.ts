import { Connection, type ConnectionOptions } from '@temporalio/client'
import {
  NativeConnection,
  type NativeConnectionOptions
} from '@temporalio/worker'
import { inject, singleton } from 'tsyringe'
import TemporalConnectionTypes from '../../enums/TemporalConnectionTypes'
import ErrorCodes from '../../errors/ErrorCodes'
import PortfolioHistoryServiceNonRetryableError from '../../errors/PortfolioHistoryServiceNonRetryableError'
import { IServiceConfig } from '../../interfaces/IServiceConfig'
import { type ITemporalConnectionManager } from '../../interfaces/ITemporalConnectionManager'

@singleton()
class TemporalConnectionManager implements ITemporalConnectionManager {
  private readonly connectionOptions: any

  public constructor(
    @inject('IServiceConfig') private readonly config: IServiceConfig
  ) {
    const { temporalConfig } = config
    // const clientCrt: Buffer = Buffer.from(temporalConfig.clientCrt, 'utf8')
    // const clientKey: Buffer = Buffer.from(temporalConfig.clientKey, 'utf8')
    // const serverCaCrt: Buffer = Buffer.from(temporalConfig.serverCrt, 'utf8')

    this.connectionOptions = {
      address: temporalConfig.clusterAddress
      // tls: {
      //   clientCertPair: {
      //     crt: clientCrt,
      //     key: clientKey
      //   },
      //   serverRootCACertificate: serverCaCrt
      // }
    }
  }

  public async getConnection(
    input: TemporalConnectionTypes
  ): Promise<NativeConnection | Connection> {
    switch (input) {
      case TemporalConnectionTypes.NATIVE:
        return await NativeConnection.connect(
          this.connectionOptions as NativeConnectionOptions
        )
      case TemporalConnectionTypes.DEFAULT:
        return await Connection.connect(
          this.connectionOptions as ConnectionOptions
        )
      default:
        throw new PortfolioHistoryServiceNonRetryableError(
          'Invalid connection type',
          ErrorCodes.INVALID_TEMPORAL_CONNECTION_TYPE
        )
    }
  }
}

export default TemporalConnectionManager
