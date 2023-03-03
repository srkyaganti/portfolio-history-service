export interface IAccount {
  address: string;
  networkId: number;
}
export interface IToken {
  networkId: number;
  symbol: string;
  address: string;
  decimal: number;
  priceSourceId: string;
}
