import { type Prisma } from '@prisma/client'
import { Expose } from 'class-transformer'

class BalanceSnapshotDTO {
  @Expose()
    accountAddress: string

  @Expose()
    accountId: string

  @Expose()
    blockNumber: number

  @Expose()
    blockTimestamp: number

  // @Expose()
  //   endOfDayTimestamp: number

  @Expose()
    fiatBalance: string

  @Expose()
    hashKey: string

  @Expose()
    jobsId: string

  @Expose()
    networkId: string

  @Expose()
    priceSnapshot: string

  @Expose()
    tokenAddress: string

  @Expose()
    tokenBalance: string

  @Expose()
    tokenDetails: string

  toModel (): Prisma.BalanceSnapshotsCreateManyInput {
    return {
      accountAddress: this.accountAddress,
      accountId: this.accountId,
      blockNumber: this.blockNumber,
      blockTimestamp: this.blockTimestamp,
      // endOfDayTimestamp: this.endOfDayTimestamp,
      fiatBalance: this.fiatBalance,
      hashKey: this.hashKey,
      jobsId: this.jobsId,
      networkId: this.networkId,
      priceSnapshot: this.priceSnapshot,
      tokenAddress: this.tokenAddress,
      tokenBalance: this.tokenBalance,
      tokenDetails: this.tokenDetails
    }
  }
}

export {
  BalanceSnapshotDTO
}
