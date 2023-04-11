import { type CurrencyEnum } from '../enums/Currency'
import type TokenPriceDTO from '../services/NetworkTokenPricing/TokenPriceDTO'

interface INetworkTokenPricingRepository {
  getPricingByNetworkIdTokenAddressTimestamp: (
    tokenAddress: string,
    networkId: string,
    timestamp: number,
    currency: CurrencyEnum
  ) => Promise<TokenPriceDTO>
}

export type { INetworkTokenPricingRepository }
