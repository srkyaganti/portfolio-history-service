import { type Prisma, type TokenPricing } from '@prisma/client'
import { inject, injectable, singleton } from 'tsyringe'
import { INetworkTokenPricingSnapshotRepository } from './INetworkTokenPricingSnapshotRepository'
import { type INetworkTokenPricingSnapshotService } from './INetworkTokenPricingSnapshotService'

@singleton()
@injectable()
class NetworkTokenPricingSnapshotService
  implements INetworkTokenPricingSnapshotService
{
  constructor(
    @inject('INetworkTokenPricingSnapshotRepository')
    private readonly networkTokenPricingSnapshotRepository: INetworkTokenPricingSnapshotRepository
  ) {}

  async createNetworkTokenPricingSnapshot(
    networkTokenPricingSnapshot: Prisma.TokenPricingCreateManyInput
  ): Promise<Prisma.BatchPayload> {
    return await this.networkTokenPricingSnapshotRepository.createMany(
      networkTokenPricingSnapshot
    )
  }

  async getNetworkTokenPricingSnapshot(
    networkId: string,
    tokenAddress: string,
    timestamp: number
  ): Promise<TokenPricing | null> {
    return await this.networkTokenPricingSnapshotRepository.getNetworkTokenPricingSnapshot(
      networkId,
      tokenAddress,
      timestamp
    )
  }

  async getNetworkTokenPricingSnapshotsByHashKey(
    hashKey: string | string[]
  ): Promise<Array<Pick<TokenPricing, 'tokenPriceHash'>> | null> {
    return await this.networkTokenPricingSnapshotRepository.getMatchingNetworkTokenPricingSnapshotsByHashKey(
      hashKey
    )
  }
}

export { NetworkTokenPricingSnapshotService }
