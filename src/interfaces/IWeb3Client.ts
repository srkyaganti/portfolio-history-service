import type Web3 from 'web3'
import { type Contract } from 'web3-eth-contract'
import { type AbiItem } from 'web3-utils'
import { type EthereumNetworksEnum } from '../enums/EthereumNetworks'

interface IWeb3Client {
  getRpcInstance: (network: EthereumNetworksEnum) => Web3
  getWsInstance: (network: EthereumNetworksEnum) => Web3
  toChecksum: (address: string) => string | false
  isValidChecksum: (address: string) => boolean
  getBlockAtTimestamp: (
    network: EthereumNetworksEnum,
    timestamp: number
  ) => Promise<EthDater.BlockResult>
  contract: (abi: AbiItem[], address: string) => Contract
}

export { type IWeb3Client }
