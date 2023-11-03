import { type BalanceSnapshots, type Prisma } from '@prisma/client'

interface IBalanceSnapshotRepository {
  createMany: (
    balanceSnapshot: Prisma.BalanceSnapshotsCreateManyInput[]
  // ) => Promise<Prisma.BatchPayload>
  ) => Promise<void>

  getBalanceSnapshot: (
    networkId: string,
    address: string,
    tokenAddress: string,
    blockNumber: number
  ) => Promise<BalanceSnapshots | null>

  getMatchingBalanceSnapshotsByHashKey: (
    hashKey: string | string[]
  ) => Promise<Array<Pick<BalanceSnapshots, 'hashKey'>> | null>

  getBalanceSnapshotsByJobId: (
    jobId: string
  ) => Promise<BalanceSnapshots[] | null>

  updateMany: (
    query: Prisma.BalanceSnapshotsUpdateManyArgs
  ) => Promise<Prisma.BatchPayload>
}

export type { IBalanceSnapshotRepository }
