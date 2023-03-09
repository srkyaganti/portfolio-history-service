import EthDater from 'ethereum-block-by-date'
import { inject, singleton } from 'tsyringe'
import Web3 from 'web3'
import Config from '../config'
import type EthereumNetworksEnum from '../enums/EthereumNetworks'

@singleton()
class Web3Client {
  private readonly web3

  public constructor (@inject('Config') private readonly config: Config) {
    this.web3 = new Web3()
  }

  public getRpcInstance = (network: EthereumNetworksEnum): Web3 => {
    return new Web3(new Web3.providers.HttpProvider(this.config.evmNetworkConfig[network].rpcUrl))
  }

  public getWsInstance = (network: EthereumNetworksEnum): Web3 => {
    return new Web3(new Web3.providers.WebsocketProvider(this.config.evmNetworkConfig[network].wsUrl))
  }

  public toCheckSum = (address: string): string | false => {
    try {
      return this.web3.utils.toChecksumAddress(address)
    } catch (error) {
      return false
    }
  }

  public checkCheckSum = (address: string): boolean => {
    try {
      return this.web3.utils.checkAddressChecksum(address)
    } catch (error) {
      return false
    }
  }

  public getBlockAtTimestamp = async (network: EthereumNetworksEnum, timestamp: number): Promise<EthDater.BlockResult> => {
    const rpcInstance = this.getRpcInstance(network)

    const ethDater = new EthDater(rpcInstance)
    return ethDater.getDate(timestamp, false)
  }
}

export default Web3Client
