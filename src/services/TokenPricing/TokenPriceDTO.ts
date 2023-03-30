import { getTime } from 'date-fns'
import { type IPricingTokenResponse } from '../../interfaces/IPricingTokenResponse'
class TokenPriceDTO {
  currency: string
  price: number
  provider: string
  requestedTimestamp: string
  bucketedTimestamp: string
  providerLastUpdatedAt: string
  createdAt: string
  timestamp: number
  tokenDetails: IPricingTokenResponse

  constructor (data?: any) {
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

// {
//     "price_data": {
//         "currency": "USD",
//         "price": 1.0008991098205666,
//         "provider": "COIN_GECKO",
//         "requested_timestamp": "2022-02-13T08:14:10.000Z",
//         "bucketed_timestamp": "2022-02-13T08:14:00Z",
//         "provider_last_updated_at": "2022-02-13T00:00:00Z",
//         "created_at": "2023-03-10T14:29:13.579Z"
//     },
//     "token": {
//         "chain_id": "137",
//         "address": "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",
//         "name": "USD COIN",
//         "symbol": "USDC",
//         "logo_url": "https://assets.coingecko.com/coins/images/6319/large/USD_Coin_icon.png?1547042389",
//         "decimals": 6,
//         "token_type": "ERC20"
//     }
// }
