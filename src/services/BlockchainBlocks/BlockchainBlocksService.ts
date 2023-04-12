import { type Blocks } from '@prisma/client'
import { inject, injectable } from 'tsyringe'
import { type IBlockchainBlock } from '../../interfaces/IBlockchainBlock'
import { IBlockchainBlocksRepository } from '../../interfaces/IBlockchainBlocksRepository'
import { type IBlockchainBlocksService } from '../../interfaces/IBlockchainBlocksService'

@injectable()
class BlockchainBlocksService implements IBlockchainBlocksService {
  constructor(
    @inject('IBlockchainBlocksRepository')
    private readonly blockchainBlocksRepository: IBlockchainBlocksRepository
  ) {}

  public findBlockInCache = async (
    timestamp: number
  ): Promise<IBlockchainBlock | null> => {
    return null
  }

  public addBlockToCache = async (block: Blocks): Promise<void> => {
    await this.blockchainBlocksRepository.addBlockToCache(block)
  }
}

export { BlockchainBlocksService }
