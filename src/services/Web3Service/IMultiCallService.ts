import { type IBalanceMulticallRequest } from './IBalanceMulticallRequest'

interface IMultiCallService {
  getBalanceAtBlockForAccountsAndTokens: (
    networkId: string,
    accountsList: string[],
    tokens: string[],
    blockNumber: number
  ) => Promise<IBalanceMulticallRequest[]>
}

export { type IMultiCallService }
