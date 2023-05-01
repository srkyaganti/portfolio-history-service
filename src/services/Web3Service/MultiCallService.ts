import { MultiCall } from 'eth-multicall'
import { chunk } from 'lodash'
import type Web3 from 'web3'
import { type AbiItem } from 'web3-utils'
import erc20ABI from '../../abis/evm/erc20.json'
import { type IWeb3Client } from '../../clients/IWeb3Client'
import Web3Client from '../../clients/Web3Client'
import Config from '../../config'
import { NetworkTokenTypeEnum } from '../../enums/NetworkToken'
import { type ILogger } from '../../logger/ILogger'
import { CSLogger } from '../../logger/Logger'
import { type INetworkToken } from '../NetworkToken/INetworkTokenRepository'
import { type IBalanceMulticallRequest } from './IBalanceMulticallRequest'
import { type IMultiCallService } from './IMultiCallService'
class MultiCallService implements IMultiCallService {
  private readonly config: Config
  private readonly web3Js: IWeb3Client
  private readonly logger: ILogger
  constructor() {
    this.config = new Config()
    this.web3Js = new Web3Client()
    this.logger = new CSLogger()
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

  private async getNativeTokenBalances(
    accounts: string[],
    nativeTokenAddress: INetworkToken,
    blockNumber: number,
    networkId: string,
    rpcInstance: Web3
  ): Promise<IBalanceMulticallRequest[]> {
    const resultNativeBalances: IBalanceMulticallRequest[] = []
    // eslint-disable-next-line no-loops/no-loops
    for (const accountAddress of accounts) {
      const key = this.getHashKey(
        networkId,
        nativeTokenAddress.address,
        accountAddress,
        blockNumber
      )
      const balance = await rpcInstance.eth.getBalance(
        accountAddress,
        blockNumber
      )
      resultNativeBalances.push({ tokenBalance: balance, key })
    }

    return resultNativeBalances
  }

  public async getBalanceAtBlockForAccountsAndTokens(
    networkId: string,
    accounts: string[],
    tokens: INetworkToken[],
    blockNumber: number,
    workflowId: string,
    jobId: string
  ): Promise<IBalanceMulticallRequest[]> {
    const mutliCallContractAddress = this.getMultiCallContractAddress(networkId)
    const rpcInstance = this.web3Js.getRpcInstance(
      this.config.getNetworkEnumFromId(networkId)
    )
    const multiCall = new MultiCall(rpcInstance, mutliCallContractAddress)

    const requests: IBalanceMulticallRequest[] = []
    tokens.forEach((token) => {
      const tokenAddress = this.web3Js.toChecksum(token.address)

      if (tokenAddress === false) return

      if (
        [NetworkTokenTypeEnum.ERC20, NetworkTokenTypeEnum.SUPER_TOKEN].includes(
          token.tokenType
        )
      ) {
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
            requests.push({
              tokenBalance: erc20Contract.methods.balanceOf(accountAddress),
              key
            })
          })
        } catch (e) {
          this.logger.error(
            e,
            `[getBalanceAtBlockForAccountsAndTokens] network token balance error`
          )
        }
      }
    })

    const chunks = chunk(
      requests,
      Number(this.config.MULTICALL_REQUEST_CHUNK_SIZE)
    )
    this.logger.info(
      `creating multicall chunks of size: ${this.config.MULTICALL_REQUEST_CHUNK_SIZE} jobId: ${jobId} workflowId: ${workflowId} for blockNumber: ${blockNumber}`
    )
    const totalChunks = chunks.length
    const chunkResultsList = [] as any[]
    chunks.forEach((requestChunk, idx) => {
      this.logger.info(
        `adding chunk: ${
          idx + 1
        }/${totalChunks} for blocknumber: ${blockNumber}`
      )
      const chunkResults = multiCall.all([requestChunk as any], {
        blockHeight: blockNumber
      })

      chunkResultsList.push(chunkResults)
    })

    // TODO: prepare chunked requests
    this.logger.info(
      `Processing chunks for blockNumber:${blockNumber} :: at now:${Date.now()} workflowId: ${workflowId} jobId: ${jobId}`
    )
    const newResults = await Promise.all(chunkResultsList)

    // Compute native token balances
    const nativeBalances = [] as any[]
    // eslint-disable-next-line no-loops/no-loops
    for (const token of tokens) {
      if (token.tokenType === NetworkTokenTypeEnum.NATIVE_TOKEN) {
        const balances = await this.getNativeTokenBalances(
          accounts,
          token,
          blockNumber,
          networkId,
          rpcInstance
        )

        nativeBalances.push(balances)
      }
    }

    this.logger.info(
      `Processed chunks for ${blockNumber} :: at now:${Date.now()}`
    )
    return [].concat(...newResults.flat(2), ...nativeBalances.flat(2))
  }
}

export { MultiCallService }
