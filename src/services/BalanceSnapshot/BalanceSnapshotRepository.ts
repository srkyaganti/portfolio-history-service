import { type BalanceSnapshots, type Prisma } from '@prisma/client'
import { inject, injectable } from 'tsyringe'
import CSPrismaClient from '../../infra/database/Prisma'
import { type IBalanceSnapshotRepository } from './IBalanceSnapshotRepository'

@injectable()
class BalanceSnapshotRepository implements IBalanceSnapshotRepository {
  private readonly ormInstance
  constructor(
    @inject('CSPrismaClient')
    private readonly ORM: CSPrismaClient
  ) {
    this.ormInstance = ORM.instance
  }

  public async createMany(
    balanceSnapshots: Prisma.BalanceSnapshotsCreateManyInput
  ): Promise<Prisma.BatchPayload> {
    // TODO: change skipDuplicates: false
    return await this.ormInstance.balanceSnapshots.createMany({
      data: balanceSnapshots,
      skipDuplicates: true
    })
  }

  public async getBalanceSnapshot(
    networkId: string,
    address: string,
    tokenAddress: string,
    blockNumber: number
  ): Promise<BalanceSnapshots | null> {
    return await this.ormInstance.balanceSnapshots.findFirst({
      where: {
        networkId,
        accountAddress: address,
        tokenAddress,
        blockNumber
      }
    })
  }

  public async getMatchingBalanceSnapshotsByHashKey(
    hashKey: string | string[]
  ): Promise<Array<Pick<BalanceSnapshots, 'hashKey'>>> {
    return await this.ormInstance.balanceSnapshots.findMany({
      where: {
        hashKey: {
          in: Array.isArray(hashKey) ? hashKey : [hashKey]
        }
      },
      select: {
        hashKey: true
      }
    })
  }

  public async getBalanceSnapshotsByJobId(
    jobId: string
  ): Promise<BalanceSnapshots[] | null> {
    return await this.ormInstance.balanceSnapshots.findMany({
      where: {
        jobsId: jobId
      }
    })
  }

  public async updateMany(
    query: Prisma.BalanceSnapshotsUpdateManyArgs
  ): Promise<Prisma.BatchPayload> {
    return await this.ormInstance.balanceSnapshots.updateMany(query)
  }
}

export { BalanceSnapshotRepository }
