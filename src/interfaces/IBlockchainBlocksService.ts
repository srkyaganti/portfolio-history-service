import { type Blocks } from '@prisma/client'
import { type IBlockchainBlock } from './IBlockchainBlock'

interface IBlockchainBlocksService {
  findBlockInCache: (timestamp: number) => Promise<IBlockchainBlock | null>
  addBlockToCache: (block: Blocks) => Promise<void>
}

export type {
  IBlockchainBlocksService
}
