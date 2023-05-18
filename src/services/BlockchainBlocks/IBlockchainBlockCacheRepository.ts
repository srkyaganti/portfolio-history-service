import { type Blocks, type Prisma } from '@prisma/client'

interface IBlockchainBlockCacheRepository {
  findFirst: (networkId: string, timestamp: number) => Promise<any>
  create: (block: Prisma.BlocksCreateInput) => Promise<Blocks>
}
export { type IBlockchainBlockCacheRepository }
