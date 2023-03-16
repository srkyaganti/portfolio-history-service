import { MultiCall } from 'eth-multicall'
import { groupBy } from 'lodash'
import { inject, injectable, singleton } from 'tsyringe'
import { type AbiItem } from 'web3-utils'
import erc20ABI from '../../abis/evm/erc20.json'
import Config from '../../config'
import { type IMultiCallService } from '../../interfaces/IMultiCallService'
import { type IWeb3Client } from '../../interfaces/IWeb3Client'
import type NetworkTokenDTO from '../NetworkToken/NetworkTokenDTO'

@injectable()
@singleton()
class MultiCallService implements IMultiCallService {
  constructor (
    @inject('Config') private readonly config: Config,
    @inject('IWeb3JS') private readonly web3Js: IWeb3Client
  ) {
  }

  private readonly getMultiCallContractAddress = (networkId: string): string => {
    const networkEnumFromId = this.config.getNetworkEnumFromId(networkId)
    return this.config.multicallContractMap[networkEnumFromId]
  }

  public getBalanceAtBlock = async (networkId: string, accounts: string[], tokens: NetworkTokenDTO[], blockNumber: number): Promise<any> => {
    const mutliCallContractAddress = this.getMultiCallContractAddress(networkId)
    const rpcInstance = this.web3Js.getRpcInstance(this.config.getNetworkEnumFromId(networkId))
    const multiCall = new MultiCall(rpcInstance, mutliCallContractAddress)

    const requests = [] as Array<{
      balance: string
      decimals: string
      key: string
      symbol: string
    }>

    tokens.forEach((token) => {
      const tokenAddress = this.web3Js.toChecksum(token.address) as string
      try {
        const erc20Contract = this.web3Js.contract(erc20ABI as AbiItem[], tokenAddress)
        requests.push(...accounts.map((accountAddress) => ({
          balance: erc20Contract.methods.balanceOf(accountAddress),
          decimals: erc20Contract.methods.decimals(),
          key: `${networkId}#${tokenAddress}#${accountAddress}`,
          symbol: token.symbol
        })))
      } catch (e) {
        console.log(e)
      }
    })

    const res = await multiCall.all([requests], { blockHeight: blockNumber })

    // group by account address and network id
    const groupedByAccount = groupBy(res.flat(2), (item) => item.key)
    console.log(JSON.stringify({ groupedByAccount }, null, 2))

    return groupedByAccount
  }
}

export {
  MultiCallService
}
