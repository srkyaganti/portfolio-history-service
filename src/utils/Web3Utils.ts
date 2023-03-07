import Web3 from 'web3'
import { inject, singleton } from 'tsyringe'
import Config from '../config'
import type EthereumNetworks from '../enums/EthereumNetworks'

@singleton()
class Web3Utils {
  private readonly web3

  public constructor (@inject('Config') private readonly config: Config) {
    this.web3 = new Web3()
  }

  public getRpcInstance = (network: EthereumNetworks) => {
    return new Web3(new Web3.providers.HttpProvider(this.config.evmNetworkConfig[network].rpcUrl))
  }

  public getWsInstance = (network: EthereumNetworks) => {
    return new Web3(new Web3.providers.WebsocketProvider(this.config.evmNetworkConfig[network].wsUrl))
  }

  public toCheckSum = (address: string) => {
    try {
      return this.web3.utils.toChecksumAddress(address)
    } catch (error) {
      return false
    }
  }

  public checkCheckSum = (address: string) => {
    try {
      return this.web3.utils.checkAddressChecksum(address)
    } catch (error) {
      return false
    }
  }
}

export default Web3Utils
