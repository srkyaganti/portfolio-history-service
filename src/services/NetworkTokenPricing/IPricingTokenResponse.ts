import { type CurrencyEnum } from '../../enums/Currency'

interface IPricingTokenResponse {
  chain_id: string
  address: string
  name: string
  symbol: string
  logo_url: string
  decimals: number
  token_type: string
}

interface IPricingTokenSnapshotResponse {
  currency: CurrencyEnum
  price: number
  provider: string
  requested_timestamp: string
  bucketed_timestamp: string
  provider_last_updated_at: string
  created_at: string
}

export type { IPricingTokenResponse, IPricingTokenSnapshotResponse }
