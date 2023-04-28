import { Connection, type ConnectionOptions } from '@temporalio/client'
import {
  NativeConnection,
  type NativeConnectionOptions
} from '@temporalio/worker'
import fs from 'fs'
import path from 'path'
import Config from '../../config'
import TemporalConnectionTypes from '../../enums/TemporalConnectionTypes'
import ErrorCodes from '../../errors/ErrorCodes'
import PortfolioHistoryServiceNonRetryableError from '../../errors/PortfolioHistoryServiceNonRetryableError'
import { type IServiceConfig } from '../../interfaces/IServiceConfig'
import { type ITemporalConnectionManager } from '../../interfaces/ITemporalConnectionManager'
class TemporalConnectionManager implements ITemporalConnectionManager {
  private readonly connectionOptions: any
  private readonly config: IServiceConfig

  public constructor() {
    this.config = new Config()
    const pwd = process.env.PWD
    if (pwd === undefined) {
      throw new Error('Present working directory PWD is undefined')
    }
    const fClientCrt = fs.readFileSync(
      path.join(pwd, `src/infra/temporal/certs/certificate.pem`)
    )
    const fClientKey = fs.readFileSync(
      path.join(pwd, `src/infra/temporal/certs/private_key_nopass.pem`)
    )
    const fServerCrt = fs.readFileSync(
      path.join(pwd, `src/infra/temporal/certs/certificate_chain.pem`)
    )

    const { temporalConfig } = this.config
    const clientCrt: Buffer = fClientCrt
    const clientKey: Buffer = fClientKey
    const serverCaCrt: Buffer = fServerCrt

    this.connectionOptions = {
      address: temporalConfig.clusterAddress,
      tls: {
        clientCertPair: {
          crt: clientCrt,
          key: clientKey
        },
        serverRootCACertificate: serverCaCrt
      }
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
