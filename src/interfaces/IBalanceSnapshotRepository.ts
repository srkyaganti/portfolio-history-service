import { type BalanceSnapshots, type Prisma } from '@prisma/client'

interface IBalanceSnapshotRepository {
  create: (balanceSnapshot: Prisma.BalanceSnapshotsCreateInput) => Promise<BalanceSnapshots | null>
  getBalanceSnapshot: (networkId: string, address: string, tokenAddress: string, blockNumber: number) => Promise<BalanceSnapshots | null>
}

export type {
  IBalanceSnapshotRepository
}
