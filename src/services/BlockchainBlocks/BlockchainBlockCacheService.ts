import { type Blocks, type Prisma } from '@prisma/client'
import { BlockchainBlockCacheRepository } from './BlockchainBlockCacheRepository'
import { type IBlockchainBlockCacheRepository } from './IBlockchainBlockCacheRepository'
import { type IBlockchainBlockCacheService } from './IBlockchainBlockCacheService'

class BlockchainBlockCacheService implements IBlockchainBlockCacheService {
  private readonly blockchainBlockCacheRepository: IBlockchainBlockCacheRepository
  public constructor() {
    this.blockchainBlockCacheRepository = new BlockchainBlockCacheRepository()
  }

  public async getBlockByTimestamp(
    networkId: string,
    timestamp: number
  ): Promise<Blocks | null> {
    return await this.blockchainBlockCacheRepository.findFirst(
      networkId,
      timestamp
    )
  }

  public async saveBlock(block: Prisma.BlocksCreateInput): Promise<Blocks> {
    return await this.blockchainBlockCacheRepository.create(block)
  }
}

export { BlockchainBlockCacheService }
