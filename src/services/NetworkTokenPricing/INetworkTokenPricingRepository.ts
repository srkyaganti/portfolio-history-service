import { type CurrencyEnum } from '../../enums/Currency'
import type TokenPriceDTO from './TokenPriceDTO'

interface INetworkTokenPricingRepository {
  getPricingByNetworkIdTokenAddressTimestamp: (
    tokenAddress: string,
    networkId: string,
    timestamp: number,
    currency: CurrencyEnum
  ) => Promise<TokenPriceDTO | null>
}

export type { INetworkTokenPricingRepository }
