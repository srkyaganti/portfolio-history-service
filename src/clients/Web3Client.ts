import EthDater from 'ethereum-block-by-date'
import { inject, injectable } from 'tsyringe'
import Web3 from 'web3'
import { type Contract } from 'web3-eth-contract'
import { type AbiItem } from 'web3-utils'
import Config from '../config'
import { type EthereumNetworksEnum } from '../enums/EthereumNetworks'
import { type IWeb3Client } from '../interfaces/IWeb3Client'

// @singleton()
@injectable()
class Web3Client implements IWeb3Client {
  private readonly web3

  public constructor(
    @inject('IServiceConfig') private readonly config: Config
  ) {
    this.web3 = new Web3()
  }

  public getRpcInstance = (network: EthereumNetworksEnum): Web3 => {
    return new Web3(
      new Web3.providers.HttpProvider(
        this.config.evmNetworkConfig[network].rpcUrl
      )
    )
  }

  public getWsInstance = (network: EthereumNetworksEnum): Web3 => {
    return new Web3(
      new Web3.providers.WebsocketProvider(
        this.config.evmNetworkConfig[network].wsUrl
      )
    )
  }

  public toChecksum = (address: string): string | false => {
    try {
      return this.web3.utils.toChecksumAddress(address)
    } catch (error) {
      // TODO: throw error and maintian consistency in return type
      return false
    }
  }

  public isValidChecksum = (address: string): boolean => {
    try {
      return this.web3.utils.checkAddressChecksum(address)
    } catch (error) {
      // TODO: throw error and maintian consistency in return type
      return false
    }
  }

  public getBlockAtTimestamp = async (
    network: EthereumNetworksEnum,
    timestamp: number
  ): Promise<EthDater.BlockResult> => {
    const rpcInstance = this.getRpcInstance(network)

    const ethDater = new EthDater(rpcInstance)
    return ethDater.getDate(timestamp, false)
  }

  public contract = (abi: AbiItem[], address: string): Contract =>
    new this.web3.eth.Contract(abi, address)
}

export default Web3Client
