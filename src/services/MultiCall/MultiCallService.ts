import { MultiCall } from 'eth-multicall'
import { container, inject, injectable } from 'tsyringe'
import { type AbiItem } from 'web3-utils'
import erc20ABI from '../../abis/evm/erc20.json'
import Config from '../../config'
import { type IMultiCallService } from '../../interfaces/IMultiCallService'
import { type INetworkToken } from '../../interfaces/INetworkTokenRepository'
import { type IWeb3Client } from '../../interfaces/IWeb3Client'

@injectable()
class MultiCallService implements IMultiCallService {
  private readonly config

  private readonly web3Js = container.resolve<IWeb3Client>('IWeb3JS')
  constructor (@inject('Config') private readonly _config: Config) {
    this.config = _config
  }

  private readonly getMultiCallContractAddress = (networkId: string): string => {
    const networkEnumFromId = this.config.getNetworkEnumFromId(networkId)
    return this.config.multicallContractMap[networkEnumFromId]
  }

  public getBalanceAtBlock = async (networkId: string, accounts: string[], tokens: INetworkToken[], blockNumber: number): Promise<Record<string, string[]>> => {
    const mutliCallContractAddress = this.getMultiCallContractAddress(networkId)
    const multiCall = new MultiCall(this.web3Js.getRpcInstance(this.config.getNetworkEnumFromId(networkId)), mutliCallContractAddress)

    const requests = [] as unknown as Array<{ balance: string, decimals: string, key: string, symbol: string }>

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

    console.log(JSON.stringify({ res: res.flat(2) }))

    return await Promise.resolve({
      1: []
    })
  }
}

export {
  MultiCallService
}
