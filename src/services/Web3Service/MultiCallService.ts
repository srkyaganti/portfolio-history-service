import { MultiCall } from 'eth-multicall'
import { chunk } from 'lodash'
import { inject, injectable, singleton } from 'tsyringe'
import { type AbiItem } from 'web3-utils'
import erc20ABI from '../../abis/evm/erc20.json'
import Config from '../../config'
import { type IBalanceMulticallRequest } from '../../interfaces/IBalanceMulticallRequest'
import { IBalanceSnapshotService } from '../../interfaces/IBalanceSnapshotService'
import { type IMultiCallService } from '../../interfaces/IMultiCallService'
import { type IWeb3Client } from '../../interfaces/IWeb3Client'
import type NetworkTokenDTO from '../NetworkToken/NetworkTokenDTO'

@injectable()
@singleton()
class MultiCallService implements IMultiCallService {
  constructor (
    @inject('IServiceConfig') private readonly config: Config,
    @inject('IWeb3JS') private readonly web3Js: IWeb3Client,
    @inject('IBalanceSnapshotService') private readonly balanceSnapshotService: IBalanceSnapshotService
  ) {
  }

  private readonly getHashKey = (networkId: string, tokenAddress: string, accountAddress: string, blockNumber: number): string => {
    const lowerTokenAddress = tokenAddress.toLowerCase()
    const lowerAccountAddress = accountAddress.toLowerCase()

    return `${networkId}#${lowerTokenAddress}#${lowerAccountAddress}#${blockNumber}`
  }

  private readonly getMultiCallContractAddress = (networkId: string): string => {
    const networkEnumFromId = this.config.getNetworkEnumFromId(networkId)
    return this.config.multicallContractMap[networkEnumFromId]
  }

  public getBalanceAtBlockForAccountsAndTokens = async (networkId: string, accounts: string[], tokens: NetworkTokenDTO[], blockNumber: number): Promise<IBalanceMulticallRequest[]> => {
    const mutliCallContractAddress = this.getMultiCallContractAddress(networkId)
    const rpcInstance = this.web3Js.getRpcInstance(this.config.getNetworkEnumFromId(networkId))
    const multiCall = new MultiCall(rpcInstance, mutliCallContractAddress)

    const existingSnapshotsFilter = tokens.map(({ address: tokenAddress }) => {
      return accounts.map((accountAddress) => this.getHashKey(networkId, tokenAddress, accountAddress, blockNumber))
    }).flat(1)

    const existingSnapshotByHash = await this.balanceSnapshotService.getBalanceSnapshotsByHashKey(existingSnapshotsFilter)
    const existingSnapshotHashes = existingSnapshotByHash !== null ? existingSnapshotByHash.map(({ hashKey }) => hashKey) : []

    const requests: IBalanceMulticallRequest[] = []

    tokens.forEach((token) => {
      const tokenAddress = this.web3Js.toChecksum(token.address)

      if (tokenAddress === false) return

      try {
        const erc20Contract = this.web3Js.contract(erc20ABI as AbiItem[], tokenAddress)
        accounts.forEach((accountAddress) => {
          const key = this.getHashKey(networkId, tokenAddress, accountAddress, blockNumber)
          // TODO: filter out existing snapshots
          if (existingSnapshotHashes.includes(key)) return

          requests.push({
            tokenBalance: erc20Contract.methods.balanceOf(accountAddress),
            decimals: erc20Contract.methods.decimals(),
            key,
            symbol: token.symbol
          })
        })
      } catch (e) {
        console.log(e)
      }
    })

    console.log(`Found ${existingSnapshotHashes.length} existing records for Block:${blockNumber} on network:${networkId} and creating ${requests.length} new requests`)

    const chunks = chunk(requests, 150)
    const totalChunks = chunks.length
    const asyncChunkRequest = chunks.map(async (requestChunk, idx) => {
      console.log(`adding chunk: ${idx + 1}/${totalChunks} for blocknumber: ${blockNumber}`)
      return await multiCall.all([requestChunk as any], { blockHeight: blockNumber })
    })

    // TODO: prepare chunked requests

    const newResults = await Promise.all(asyncChunkRequest)

    console.log({ newResults })

    return ([] as IBalanceMulticallRequest[])
  }
}

export {
  MultiCallService
}
