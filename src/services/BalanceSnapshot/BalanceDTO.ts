import { type Prisma } from '@prisma/client'
import { Expose } from 'class-transformer'

class BalanceSnapshotDTO {
  @Expose()
  accountAddress: string

  @Expose()
  blockNumber: number

  @Expose()
  accountRefId: string

  @Expose()
  blockTimestamp: number

  @Expose()
  endOfDayTimestamp: number

  @Expose()
  hashKey: string

  @Expose()
  jobsId: string

  @Expose()
  networkId: string

  @Expose()
  tokenAddress: string

  @Expose()
  tokenBalance: string

  toModel(): Prisma.BalanceSnapshotsCreateManyInput {
    return {
      accountAddress: this.accountAddress,
      accountRefId: this.accountRefId,
      blockNumber: this.blockNumber,
      blockTimestamp: this.blockTimestamp,
      endOfDayTimestamp: this.endOfDayTimestamp,
      hashKey: this.hashKey,
      jobsId: this.jobsId,
      networkId: this.networkId,
      tokenAddress: this.tokenAddress,
      tokenBalance: this.tokenBalance,
    }
  }
}

export { BalanceSnapshotDTO }
