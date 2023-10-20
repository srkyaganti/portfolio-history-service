import { ContractCallContext } from 'ethereum-multicall'

interface IBalanceMulticallRequest {
  tokenBalance: string
  key: string
}

interface IBalanceEthereumMulticallRequest extends ContractCallContext {}

export { type IBalanceMulticallRequest, type IBalanceEthereumMulticallRequest }
