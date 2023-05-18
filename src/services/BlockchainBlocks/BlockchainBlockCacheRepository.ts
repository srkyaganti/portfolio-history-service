import { type Blocks, type Prisma } from '@prisma/client'
import PrismaFactory from '../../infra/database/Prisma'
import { type IBlockchainBlockCacheRepository } from './IBlockchainBlockCacheRepository'

class BlockchainBlockCacheRepository
  implements IBlockchainBlockCacheRepository
{
  private readonly ormInstance
  private readonly prismaClient: PrismaFactory
  constructor() {
    const prismaFactoryInstance = new PrismaFactory()
    this.ormInstance = prismaFactoryInstance.instance
  }

  async findFirst(networkId: string, timestamp: number): Promise<any> {
    return await this.ormInstance.blocks.findFirst({
      where: {
        networkId,
        endOfDayTimestamp: timestamp
      }
    })
  }

  async create(block: Prisma.BlocksCreateInput): Promise<Blocks> {
    return await this.ormInstance.blocks.upsert({
      where: {
        networkId_blockNumber: {
          blockNumber: block.blockNumber,
          networkId: block.networkId
        }
      },
      create: block,
      update: block
    })
  }
}

export { BlockchainBlockCacheRepository }
