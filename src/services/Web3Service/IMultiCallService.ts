import { type IBalanceMulticallRequest } from './IBalanceMulticallRequest'

interface IMultiCallService {
  getBalanceAtBlockForAccountsAndTokens: (
    networkId: string,
    accountsList: string[],
    tokens: string[],
    blockNumber: number,
    workflowId: string,
    jobId: string
  ) => Promise<IBalanceMulticallRequest[]>
}

export { type IMultiCallService }
