import { type BalanceSnapshots, type Prisma } from '@prisma/client'
import { inject, injectable, singleton } from 'tsyringe'
import CSPrismaClient from '../../infra/database/Prisma'
import { IBalanceSnapshotRepository } from './IBalanceSnapshotRepository'
import { type IBalanceSnapshotService } from './IBalanceSnapshotService'

@injectable()
@singleton()
class BalanceSnapshotService implements IBalanceSnapshotService {
  private readonly ormInstance
  public constructor(
    @inject('IBalanceSnapshotRepository')
    private readonly balanceSnapshotRepository: IBalanceSnapshotRepository,

    @inject('CSPrismaClient')
    private readonly ORM: CSPrismaClient
  ) {
    this.ormInstance = ORM.instance
  }

  async createBalanceSnapshot(
    balanceSnapshot: Prisma.BalanceSnapshotsCreateManyInput
  ): Promise<Prisma.BatchPayload> {
    return await this.balanceSnapshotRepository.createMany(balanceSnapshot)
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
