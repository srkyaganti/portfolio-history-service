import type Web3 from 'web3'
import { type Contract } from 'web3-eth-contract'
import { type AbiItem } from 'web3-utils'
import { type EthereumNetworksEnum } from '../enums/EthereumNetworks'

interface IWeb3Client {
  contract: (abi: AbiItem[], address: string) => Contract
  getRpcInstance: (network: EthereumNetworksEnum) => Web3
  getWsInstance: (network: EthereumNetworksEnum) => Web3
  isValidChecksum: (address: string) => boolean
  toChecksum: (address: string) => string | false
}

export { type IWeb3Client }
