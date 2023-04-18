import { getTime } from 'date-fns'
import { type CurrencyEnum } from '../../enums/Currency'
import { type IPricingTokenResponse } from './IPricingTokenResponse'

class TokenPriceDTO {
  currency: CurrencyEnum
  price: number
  provider: string
  requestedTimestamp: string
  bucketedTimestamp: string
  providerLastUpdatedAt: string
  createdAt: string
  timestamp: number
  tokenDetails: IPricingTokenResponse

  constructor(data?: any) {
    this.currency = data?.currency
    this.price = data?.price
    this.provider = data?.provider
    this.timestamp = getTime(new Date(data?.requested_timestamp))
    this.requestedTimestamp = data?.requested_timestamp
    this.bucketedTimestamp = data?.bucketed_timestamp
    this.providerLastUpdatedAt = data?.provider_last_updated_at
    this.createdAt = data?.created_at
    this.tokenDetails = data?.token
  }
}

export default TokenPriceDTO
