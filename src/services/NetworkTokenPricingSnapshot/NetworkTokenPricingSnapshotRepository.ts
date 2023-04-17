import { type Prisma, type TokenPricing } from '@prisma/client'
import { inject, injectable } from 'tsyringe'
import CSPrismaClient from '../../infra/database/Prisma'
import { type INetworkTokenPricingSnapshotRepository } from './INetworkTokenPricingSnapshotRepository'

@injectable()
class NetworkTokenPricingSnapshotRepository
  implements INetworkTokenPricingSnapshotRepository
{
  private readonly ormInstance

  constructor(
    @inject('CSPrismaClient')
    private readonly ORM: CSPrismaClient
  ) {
    this.ormInstance = ORM.instance
  }

  async createMany(
    networkTokenPricingSnapshot: Prisma.TokenPricingCreateManyInput
  ): Promise<Prisma.BatchPayload> {
    return await this.ormInstance.tokenPricing.createMany({
      data: networkTokenPricingSnapshot,
      skipDuplicates: true
    })
  }

  async getNetworkTokenPricingSnapshot(
    networkId: string,
    tokenAddress: string,
    timestamp: number
  ): Promise<TokenPricing | null> {
    return await this.ormInstance.tokenPricing.findFirst({
      where: {
        networkId,
        tokenAddress,
        timestamp
      }
    })
  }

  async getMatchingNetworkTokenPricingSnapshotsByHashKey(
    hashKey: string | string[]
  ): Promise<Array<Pick<TokenPricing, 'tokenPriceHash'>> | null> {
    return await this.ormInstance.tokenPricing.findMany({
      where: {
        tokenPriceHash: {
          in: Array.isArray(hashKey) ? hashKey : [hashKey]
        }
      },
      select: {
        tokenPriceHash: true
      }
    })
  }
}

export { NetworkTokenPricingSnapshotRepository }
