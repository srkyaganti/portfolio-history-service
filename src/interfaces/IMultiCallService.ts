import type NetworkTokenDTO from '../services/NetworkToken/NetworkTokenDTO'

interface IMultiCallService {
  getBalanceAtBlock: (networkId: string, accounts: string[], tokens: NetworkTokenDTO[], blockNumber: number,) => Promise<void>
}

export {
  type IMultiCallService
}
