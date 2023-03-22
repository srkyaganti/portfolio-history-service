import type NetworkTokenDTO from '../services/NetworkToken/NetworkTokenDTO'
import { type IBalanceMulticallRequest } from './IBalanceMulticallRequest'

interface IMultiCallService {
  getBalanceAtBlockForAccountsAndTokens: (networkId: string, accountsList: string[], tokens: NetworkTokenDTO[], blockNumber: number,) => Promise<IBalanceMulticallRequest[]>
}

export {
  type IMultiCallService
}
