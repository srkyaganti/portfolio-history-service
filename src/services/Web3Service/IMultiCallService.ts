import { type INetworkToken } from '../NetworkToken/INetworkTokenRepository'
import { type IBalanceMulticallRequest } from './IBalanceMulticallRequest'

interface IMultiCallService {
  getBalanceAtBlockForAccountsAndTokens: (
    networkId: string,
    accountsList: string[],
    tokens: INetworkToken[],
    blockNumber: number,
    workflowId: string,
    jobId: string
  ) => Promise<IBalanceMulticallRequest[]>
}

export { type IMultiCallService }
