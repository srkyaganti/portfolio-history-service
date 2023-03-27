import { type Connection } from '@temporalio/client'
import { type NativeConnection } from '@temporalio/worker'

interface ITemporalConnection {
  getConnection: () => Promise<Connection>
  getNativeConnection: () => Promise<NativeConnection>
}

export type {
  ITemporalConnection
}
