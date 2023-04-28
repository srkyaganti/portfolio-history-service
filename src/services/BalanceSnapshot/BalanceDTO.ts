import { type Prisma } from '@prisma/client'
import { Expose } from 'class-transformer'
import { CurrencyEnum } from '../../enums/Currency'
import { IPricingTokenResponse } from '../NetworkTokenPricing/IPricingTokenResponse'

class BalanceSnapshotDTO {
  @Expose()
  accountAddress: string

  @Expose()
  accountRefId: string

  @Expose()
  blockNumber: number

  @Expose()
  blockTimestamp: number

  @Expose()
  endOfDayTimestamp: number

  @Expose()
  startOfDayTimestamp: number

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

  @Expose()
  tokenPriceHash: string

  @Expose()
  fiatBalance: string

  @Expose()
  currency: CurrencyEnum

  @Expose()
  tokenDetails?: IPricingTokenResponse

  @Expose()
  toModel(): Prisma.BalanceSnapshotsCreateManyInput {
    return {
      accountAddress: this.accountAddress,
      accountRefId: this.accountRefId,
      blockNumber: this.blockNumber,
      blockTimestamp: this.blockTimestamp,
      currency: this.currency ?? null,
      endOfDayTimestamp: this.endOfDayTimestamp,
      startOfDayTimestamp: this.startOfDayTimestamp,
      fiatBalance: this.fiatBalance ?? null,
      hashKey: this.hashKey,
      jobsId: this.jobsId,
      networkId: this.networkId,
      tokenAddress: this.tokenAddress,
      tokenBalance: this.tokenBalance,
      tokenPriceHash: this.tokenPriceHash
    }
  }
}

export { BalanceSnapshotDTO }
