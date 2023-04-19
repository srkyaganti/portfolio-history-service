import { MultiCall } from 'eth-multicall'
import { chunk } from 'lodash'
import { type AbiItem } from 'web3-utils'
import erc20ABI from '../../abis/evm/erc20.json'
import { type IWeb3Client } from '../../clients/IWeb3Client'
import Web3Client from '../../clients/Web3Client'
import Config from '../../config'
import { BalanceSnapshotService } from '../BalanceSnapshot/BalanceSnapshotService'
import { type IBalanceSnapshotService } from '../BalanceSnapshot/IBalanceSnapshotService'
import { type IBalanceMulticallRequest } from './IBalanceMulticallRequest'
import { type IMultiCallService } from './IMultiCallService'

class MultiCallService implements IMultiCallService {
  private readonly config: Config
  private readonly web3Js: IWeb3Client
  private readonly balanceSnapshotService: IBalanceSnapshotService
  constructor() {
    this.config = new Config()
    this.web3Js = new Web3Client()
    this.balanceSnapshotService = new BalanceSnapshotService()
  }

  private readonly getHashKey = (
    networkId: string,
    tokenAddress: string,
    accountAddress: string,
    blockNumber: number
  ): string => {
    const lowerTokenAddress = tokenAddress.toLowerCase()
    const lowerAccountAddress = accountAddress.toLowerCase()

    return `${networkId}#${lowerTokenAddress}#${lowerAccountAddress}#${blockNumber}`
  }

  private readonly getMultiCallContractAddress = (
    networkId: string
  ): string => {
    const networkEnumFromId = this.config.getNetworkEnumFromId(networkId)
    return this.config.multicallContractMap[networkEnumFromId]
  }

  public getBalanceAtBlockForAccountsAndTokens = async (
    networkId: string,
    accounts: string[],
    tokens: string[],
    blockNumber: number
  ): Promise<IBalanceMulticallRequest[]> => {
    const mutliCallContractAddress = this.getMultiCallContractAddress(networkId)
    const rpcInstance = this.web3Js.getRpcInstance(
      this.config.getNetworkEnumFromId(networkId)
    )
    const multiCall = new MultiCall(rpcInstance, mutliCallContractAddress)

    const requests: IBalanceMulticallRequest[] = []

    tokens.forEach((token) => {
      const tokenAddress = this.web3Js.toChecksum(token)

      if (tokenAddress === false) return

      try {
        const erc20Contract = this.web3Js.contract(
          erc20ABI as AbiItem[],
          tokenAddress
        )
        accounts.forEach((accountAddress) => {
          const key = this.getHashKey(
            networkId,
            tokenAddress,
            accountAddress,
            blockNumber
          )
          // TODO: filter out existing snapshots
          // if (existingSnapshotHashes.includes(key)) return

          requests.push({
            tokenBalance: erc20Contract.methods.balanceOf(accountAddress),
            key
          })
        })
      } catch (e) {
        console.log(e)
      }
    })

    // console.log(`Found ${existingSnapshotHashes.length} existing records for Block:${blockNumber} on network:${networkId} and creating ${requests.length} new requests`)

    const chunks = chunk(requests, 300)
    const totalChunks = chunks.length
    const asyncChunkRequest = chunks.map(async (requestChunk, idx) => {
      console.log(
        `adding chunk: ${
          idx + 1
        }/${totalChunks} for blocknumber: ${blockNumber}`
      )
      return await multiCall.all([requestChunk as any], {
        blockHeight: blockNumber
      })
    })

    // TODO: prepare chunked requests

    const newResults = await Promise.all(asyncChunkRequest)

    return newResults.flat(2)
  }
}

export { MultiCallService }
