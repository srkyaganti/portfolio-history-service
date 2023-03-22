import { type CurrencyEnum } from '../enums/Currency'
import type TokenPriceDTO from '../services/TokenPricing/TokenPriceDTO'

interface INetworkTokenPricingService {
  getTokenPrice: (networkId: string, tokenAddress: string, timestamp: number, currency?: CurrencyEnum) => Promise<TokenPriceDTO[]>
}
export { type INetworkTokenPricingService }
