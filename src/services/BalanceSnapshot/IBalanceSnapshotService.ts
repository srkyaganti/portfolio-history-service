import { type BalanceSnapshots, type Prisma } from '@prisma/client'

interface IBalanceSnapshotService {
  createBalanceSnapshot: (
    balanceSnapshot: Prisma.BalanceSnapshotsCreateManyInput[]
  // ) => Promise<Prisma.BatchPayload>
  ) => Promise<void>

  getBalanceSnapshot: (
    networkId: string,
    address: string,
    tokenAddress: string,
    blockNumber: number
  ) => Promise<BalanceSnapshots | null>

  getBalanceSnapshotsByHashKey: (
    hashKey: string | string[]
  ) => Promise<Array<Pick<BalanceSnapshots, 'hashKey'>> | null>

  getBalanceSnapshotsByJobId: (
    jobId: string
  ) => Promise<BalanceSnapshots[] | null>

  updateBalanceSnapshotMany: (
    batchQueries: Prisma.BalanceSnapshotsUpdateManyArgs[]
  ) => Promise<Prisma.BatchPayload[]>
}

export type { IBalanceSnapshotService }
