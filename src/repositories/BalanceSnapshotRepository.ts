import { type BalanceSnapshots, type Prisma } from '@prisma/client'
import { inject, injectable } from 'tsyringe'
import CSPrismaClient from '../infra/database/Prisma'
import { type IBalanceSnapshotRepository } from '../interfaces/IBalanceSnapshotRepository'

@injectable()
class BalanceSnapshotRepository implements IBalanceSnapshotRepository {
  private readonly ormInstance
  constructor (@inject('CSPrismaClient') private readonly ORM: CSPrismaClient) {
    this.ormInstance = ORM.instance
  }

  public async create (balanceSnapshot: Prisma.BalanceSnapshotsCreateInput): Promise<BalanceSnapshots | null> {
    return await this.ormInstance.balanceSnapshots.create({ data: balanceSnapshot })
  }

  public async getBalanceSnapshot (networkId: string, address: string, tokenAddress: string, blockNumber: number): Promise<BalanceSnapshots | null> {
    return await this.ormInstance.balanceSnapshots.findFirst({
      where: {
        networkId,
        accountAddress: address,
        tokenAddress,
        blockNumber
      }
    })
  }
}

export {
  BalanceSnapshotRepository
}
