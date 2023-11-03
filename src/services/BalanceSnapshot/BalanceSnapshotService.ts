import { type BalanceSnapshots, type Prisma } from '@prisma/client'
import { BalanceSnapshotRepository } from './BalanceSnapshotRepository'
import { type IBalanceSnapshotRepository } from './IBalanceSnapshotRepository'
import { type IBalanceSnapshotService } from './IBalanceSnapshotService'

class BalanceSnapshotService implements IBalanceSnapshotService {
  private readonly balanceSnapshotRepository: IBalanceSnapshotRepository

  constructor() {
    this.balanceSnapshotRepository = new BalanceSnapshotRepository()
  }

  async createBalanceSnapshot(
    balanceSnapshot: Prisma.BalanceSnapshotsCreateManyInput[]
  // ): Promise<Prisma.BatchPayload> {
  ): Promise<void> {
    await this.balanceSnapshotRepository.createMany(balanceSnapshot)
  }

  async getBalanceSnapshot(
    networkId: string,
    address: string,
    tokenAddress: string,
    blockNumber: number
  ): Promise<BalanceSnapshots | null> {
    return await this.balanceSnapshotRepository.getBalanceSnapshot(
      networkId,
      address,
      tokenAddress,
      blockNumber
    )
  }

  async getBalanceSnapshotsByHashKey(
    hashKey: string | string[]
  ): Promise<Array<Pick<BalanceSnapshots, 'hashKey'>> | null> {
    return await this.balanceSnapshotRepository.getMatchingBalanceSnapshotsByHashKey(
      hashKey
    )
  }

  async getBalanceSnapshotsByJobId(
    jobId: string
  ): Promise<BalanceSnapshots[] | null> {
    return await this.balanceSnapshotRepository.getBalanceSnapshotsByJobId(
      jobId
    )
  }

  async updateBalanceSnapshotMany(
    batchQueries: Prisma.BalanceSnapshotsUpdateManyArgs[]
  ): Promise<Prisma.BatchPayload[]> {
    const queriesList: Array<Promise<Prisma.BatchPayload>> = []
    batchQueries.forEach((query) => {
      queriesList.push(this.balanceSnapshotRepository.updateMany(query))
    })
    return await Promise.all(queriesList)
  }
}

export { BalanceSnapshotService }
