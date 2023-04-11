import { type Blocks } from '@prisma/client'
import { inject, injectable, singleton } from 'tsyringe'
import CSPrismaClient from '../../infra/database/Prisma'
import { type IBlockchainBlocksRepository } from '../../interfaces/IBlockchainBlocksRepository'

@injectable()
@singleton()
class BlockchainBlocksRepository implements IBlockchainBlocksRepository {
  private readonly ormInstance
  constructor(@inject('CSPrismaClient') private readonly ORM: CSPrismaClient) {
    this.ormInstance = ORM.instance
  }

  async findInCache(
    networkId: string,
    timestamp: number
  ): Promise<Blocks | null> {
    return await this.ormInstance.blocks.findFirst({
      where: {
        networkId
        // endOfDayTimestamp: timestamp
      }
    })
  }

  async addBlockToCache(block: Blocks): Promise<void> {
    await this.ormInstance.blocks.create({
      data: block
    })
  }
}

export { BlockchainBlocksRepository }
