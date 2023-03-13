export interface IAccount {
  address: string
  networkId: string
}
export interface IToken {
  networkId: string
  symbol: string
  address: string
  decimal: number
  priceSourceId: string
}
