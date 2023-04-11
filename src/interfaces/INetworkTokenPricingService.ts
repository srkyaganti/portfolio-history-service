import { type CurrencyEnum } from '../enums/Currency'
import type TokenPriceDTO from '../services/NetworkTokenPricing/TokenPriceDTO'
import { type IPricingTokenResponse } from './IPricingTokenResponse'

interface INetworkTokenPricingService {
  getTokenPriceAtNearestTimestamp: (
    networkId: string,
    tokenAddress: string,
    timestamp: number,
    currency?: CurrencyEnum
  ) => Promise<TokenPriceDTO>
}

interface INetworkTokenPricingRequest {
  chain_id: string
  address: string
  currency: CurrencyEnum
  timestamp: string
  include_token_info: boolean
}

interface INetworkTokenPricingResponse {
  price_data: {
    currency: CurrencyEnum
    price: number
    provider: string
    requested_timestamp: string
    bucketed_timestamp: string
    provider_last_updated_at: string
    created_at: string
  }
  token: IPricingTokenResponse
}

export type {
  INetworkTokenPricingService,
  INetworkTokenPricingResponse,
  INetworkTokenPricingRequest,
}
