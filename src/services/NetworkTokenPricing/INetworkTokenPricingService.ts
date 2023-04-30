import { type CurrencyEnum } from '../../enums/Currency'
import {
  type IPricingTokenResponse,
  type IPricingTokenSnapshotResponse
} from './IPricingTokenResponse'
import type TokenPriceDTO from './TokenPriceDTO'

interface INetworkTokenPricingService {
  getTokenPriceAtNearestTimestamp: (
    networkId: string,
    tokenAddress: string,
    timestamp: number,
    currency?: CurrencyEnum
  ) => Promise<TokenPriceDTO | null>
}

interface INetworkTokenPricingRequest {
  chain_id: string
  address: string
  currency: CurrencyEnum
  timestamp: string
  include_token_info?: boolean
}

interface INetworkTokenPricingResponse {
  price_data: IPricingTokenSnapshotResponse
  token: IPricingTokenResponse
}

export type {
  INetworkTokenPricingService,
  INetworkTokenPricingResponse,
  INetworkTokenPricingRequest
}
