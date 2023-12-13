import { ContractCallResults, Multicall } from 'ethereum-multicall'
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
import {
  type IBalanceEthereumMulticallRequest,
  type IBalanceMulticallRequest
} from './IBalanceMulticallRequest'
import { type IMultiCallService } from './IMultiCallService'
import { BigNumberUtils } from '../../utils/bigNumber'
import { IBigNumberUtils } from '../../utils/IBigNumberUtils'

class MultiCallService implements IMultiCallService {
  private readonly config: Config
  private readonly web3Js: IWeb3Client
  private readonly logger: ILogger
  private readonly bigNumberUtils: IBigNumberUtils

  constructor() {
    this.config = new Config()
    this.web3Js = new Web3Client()
    this.logger = new CSLogger()
    this.bigNumberUtils = new BigNumberUtils()
  }

  public async getBalanceAtBlockForAccountsAndTokens(
    networkId: string,
    accounts: string[],
    tokens: INetworkToken[],
    blockNumber: number,
    workflowId: string,
    jobId: string
  ): Promise<IBalanceMulticallRequest[]> {
    const rpcInstance = this.web3Js.getRpcInstance(
      this.config.getNetworkEnumFromId(networkId)
    )
    const multiCall = new Multicall({
      web3Instance: rpcInstance,
      tryAggregate: true
    })

    const requests: IBalanceEthereumMulticallRequest[] = []
    tokens.forEach((token) => {
      const tokenAddress = this.web3Js.toChecksum(token.address)

      if (tokenAddress === false) return

      if (
        [NetworkTokenTypeEnum.ERC20, NetworkTokenTypeEnum.SUPER_TOKEN].includes(
          token.tokenType
        )
      ) {
        try {
          accounts.forEach((accountAddress) => {
            const key = this.getHashKey(
              networkId,
              tokenAddress,
              accountAddress,
              blockNumber
            )
            // TODO: filter out existing snapshots
            requests.push({
              reference: key,
              contractAddress: tokenAddress,
              abi: erc20ABI as AbiItem[],
              calls: [
                {
                  reference: 'balance',
                  methodName: 'balanceOf',
                  methodParameters: [accountAddress]
                }
              ]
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

    const chunks: IBalanceEthereumMulticallRequest[][] = chunk(
      requests,
      Number(this.config.MULTICALL_REQUEST_CHUNK_SIZE)
    )
    this.logger.info(
      `creating multicall chunks of size: ${this.config.MULTICALL_REQUEST_CHUNK_SIZE} jobId: ${jobId} workflowId: ${workflowId} for blockNumber: ${blockNumber}`
    )
    const totalChunks = chunks.length
    const chunkResultsList = [] as ContractCallResults[]

    const blockNumberStr = `${blockNumber}`

    const chunkOfChunks: IBalanceEthereumMulticallRequest[][][] = chunk(chunks, 5)
    for (let idx = 0; idx < chunkOfChunks.length; idx++) {
      const chunkChunks = chunkOfChunks[idx]
      chunkResultsList.push(...(await Promise.all(chunkChunks.map((chunk) => multiCall.call(chunk, { blockNumber: blockNumberStr })))));
    }

    // for (let idx = 0; idx < chunkResultsList.length; idx++) {
    //   this.logger.info(
    //     `adding chunk: ${
    //       idx + 1
    //     }/${totalChunks} for blocknumber: ${blockNumber}`
    //   )
    //   const chunkResults = await multiCall.call(chunks[idx], {
    //     blockNumber: `${blockNumber}`
    //   })
    //   chunkResultsList.push(chunkResults)
    // }

    // TODO: prepare chunked requests
    this.logger.info(
      `Processing chunks for blockNumber:${blockNumber} :: at now:${Date.now()} workflowId: ${workflowId} jobId: ${jobId}`
    )
    const newResults = await Promise.all(chunkResultsList)
    const erc20BalanceResult: IBalanceMulticallRequest[] = []

    newResults.forEach((response) => {
      Object.entries(response.results).forEach(
        ([reference, { callsReturnContext }]) => {
          erc20BalanceResult.push({
            // @ts-ignore
            tokenBalance: this.bigNumberUtils.from(
              callsReturnContext[0]?.returnValues[0]?.hex || '0x0'
            ).toString(10),
            key: reference
          })
        }
      )
    })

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
    return erc20BalanceResult.concat(...nativeBalances.flat(2))
  }

  private delay(ms: number) {
    this.logger.info(`delaying for ${ms}ms`)
    return new Promise((res) => setTimeout(res, ms))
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
}

export { MultiCallService }
