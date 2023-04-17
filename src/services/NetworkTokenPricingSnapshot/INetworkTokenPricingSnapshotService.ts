import { type Prisma, type TokenPricing } from '@prisma/client'

interface INetworkTokenPricingSnapshotService {
  createNetworkTokenPricingSnapshot: (
    networkTokenPricingSnapshot: Prisma.TokenPricingCreateManyInput
  ) => Promise<Prisma.BatchPayload>

  getNetworkTokenPricingSnapshot: (
    networkId: string,
    tokenAddress: string,
    timestamp: number
  ) => Promise<TokenPricing | null>

  getNetworkTokenPricingSnapshotsByHashKey: (
    hashKey: string | string[]
  ) => Promise<Array<Pick<TokenPricing, 'tokenPriceHash'>> | null>
}

export type { INetworkTokenPricingSnapshotService }
