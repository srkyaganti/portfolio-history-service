import { type BalanceSnapshots, type Prisma } from '@prisma/client'
import { inject } from 'tsyringe'
import { IBalanceSnapshotRepository } from '../../interfaces/IBalanceSnapshotRepository'
import { type IBalanceSnapshotService } from '../../interfaces/IBalanceSnapshotService'
import { type BalanceSnapshotDTO } from './BalanceDTO'

class BalanceSnapshotService implements IBalanceSnapshotService {
  public constructor (
    @inject('IBalanceSnapshotRepository') private readonly balanceSnapshotRepository: IBalanceSnapshotRepository
  ) {
  }

  async createBalanceSnapshot (balanceSnapshot: BalanceSnapshotDTO): Promise<BalanceSnapshots | null> {
    return await this.balanceSnapshotRepository.create(balanceSnapshot as Prisma.BalanceSnapshotsCreateInput)
  }

  async getBalanceSnapshot (networkId: string, address: string, tokenAddress: string, blockNumber: number): Promise<BalanceSnapshots | null> {
    return await this.balanceSnapshotRepository.getBalanceSnapshot(networkId, address, tokenAddress, blockNumber)
  }
}

export {
  BalanceSnapshotService
}
