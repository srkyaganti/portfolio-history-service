import { type Blocks, type Prisma } from '@prisma/client'

interface IBlockchainBlockCacheService {
  getBlockByTimestamp: (
    networkId: string,
    timestamp: number
  ) => Promise<Blocks | null>

  saveBlock: (block: Prisma.BlocksCreateInput) => Promise<Blocks>
}

export { type IBlockchainBlockCacheService }
