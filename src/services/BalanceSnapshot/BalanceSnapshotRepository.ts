import { type BalanceSnapshots, type Prisma } from '@prisma/client'
import PrismaFactory from '../../infra/database/Prisma'
import { type IBalanceSnapshotRepository } from './IBalanceSnapshotRepository'
import { chunk } from 'lodash'
class BalanceSnapshotRepository implements IBalanceSnapshotRepository {
  private readonly ormInstance
  constructor() {
    const PrismaFactoryInstance = new PrismaFactory()
    this.ormInstance = PrismaFactoryInstance.instance
  }

  public async createMany(
    balanceSnapshots: Prisma.BalanceSnapshotsCreateManyInput[]
  ): Promise<void> {
    // TODO: change skipDuplicates: false
    await this.ormInstance.$transaction(chunk(balanceSnapshots, 100).map((chunk) =>
        this.ormInstance.balanceSnapshots.createMany({
          data: chunk,
          skipDuplicates: false
        })))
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
