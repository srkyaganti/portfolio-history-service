import type TokenPriceDTO from '../services/TokenPricing/TokenPriceDTO'

interface INetworkTokenPricingRepository {
  getPricingByNetworkIdTokenAddressTimestamp: (tokenAddress: string, networkId: string, timestamp: number) => Promise<TokenPriceDTO>
}

export type { INetworkTokenPricingRepository }
