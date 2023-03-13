import { type INetworkToken } from './INetworkTokenRepository'

interface IMultiCallService {
  getBalanceAtBlock: (networkId: string, accounts: string[], tokens: INetworkToken[], blockNumber: number,) => Promise<Record<string, string[]>>
}

export {
  type IMultiCallService
}
