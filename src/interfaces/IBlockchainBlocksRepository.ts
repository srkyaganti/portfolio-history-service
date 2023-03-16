import { type Blocks } from '@prisma/client'

interface IBlockchainBlocksRepository {
  findInCache: (networkId: string, timestamp: number) => Promise<Blocks | null>
  addBlockToCache: (block: Blocks) => Promise<void>
}

export type {
  IBlockchainBlocksRepository
}
