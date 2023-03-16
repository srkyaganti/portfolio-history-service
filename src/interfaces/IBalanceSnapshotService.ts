import { type BalanceSnapshots } from '@prisma/client'
import { type BalanceSnapshotDTO } from '../services/BalanceSnapshot/BalanceDTO'

interface IBalanceSnapshotService {
  createBalanceSnapshot: (balanceSnapshot: BalanceSnapshotDTO) => Promise<BalanceSnapshots | null>
  getBalanceSnapshot: (networkId: string, address: string, tokenAddress: string, blockNumber: number) => Promise<BalanceSnapshots | null>
}

export type {
  IBalanceSnapshotService
}
