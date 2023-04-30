import { type Connection } from '@temporalio/client'
import { type NativeConnection } from '@temporalio/worker'
import type TemporalConnectionTypes from '../enums/TemporalConnectionTypes'

interface ITemporalConnectionManager {
  getConnection: (
    input: TemporalConnectionTypes
  ) => Promise<NativeConnection | Connection>
}

export { type ITemporalConnectionManager }
