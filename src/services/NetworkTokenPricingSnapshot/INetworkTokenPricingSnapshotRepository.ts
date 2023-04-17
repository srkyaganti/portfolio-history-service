import { type Prisma, type TokenPricing } from '@prisma/client'

interface INetworkTokenPricingSnapshotRepository {
  createMany: (
    networkTokenPricingSnapshot: Prisma.TokenPricingCreateManyInput
  ) => Promise<Prisma.BatchPayload>
  getNetworkTokenPricingSnapshot: (
    networkId: string,
    tokenAddress: string,
    timestamp: number
  ) => Promise<TokenPricing | null>
  getMatchingNetworkTokenPricingSnapshotsByHashKey: (
    hashKey: string | string[]
  ) => Promise<Array<Pick<TokenPricing, 'tokenPriceHash'>> | null>
}

export type { INetworkTokenPricingSnapshotRepository }
