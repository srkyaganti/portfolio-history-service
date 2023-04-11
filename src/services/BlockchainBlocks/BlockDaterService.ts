import { plainToClass } from 'class-transformer'
import { getTime } from 'date-fns'
import EthDater from 'ethereum-block-by-date'
import { container, inject, injectable, singleton } from 'tsyringe'
import Config from '../../config'
import { IBlockchainBlocksRepository } from '../../interfaces/IBlockchainBlocksRepository'
import { type IBlockDaterService } from '../../interfaces/IBlockDaterService'
import { type IWeb3Client } from '../../interfaces/IWeb3Client'
import BlockDTO from './BlockDTO'

@injectable()
@singleton()
class BlockDaterService implements IBlockDaterService {
  constructor(
    @inject('IServiceConfig') private readonly config: Config,
    @inject('IBlockchainBlocksRepository')
    private readonly blockchainBlocksRepository: IBlockchainBlocksRepository
  ) {}

  public async getBlockNumbersInRange(
    networkId: string,
    startDate: number,
    endDate: number
  ): Promise<BlockDTO[]> {
    const formattedStartDate = getTime(startDate)
    const formattedEndDate = getTime(endDate)
    const network = this.config.getNetworkEnumFromId(networkId)
    const web3Instance = container
      .resolve<IWeb3Client>('IWeb3JS')
      .getRpcInstance(network)
    const EthDaterInstance = new EthDater(web3Instance)

    // eslint-disable-next-line @typescript-eslint/await-thenable
    const block = await EthDaterInstance.getEvery(
      'month',
      formattedStartDate,
      formattedEndDate,
      1,
      false,
      false
    )

    return block.map((block) =>
      plainToClass(BlockDTO, {
        blockNumber: block.block,
        blockTimestamp: block.timestamp * 1000, // convert to unix timestamp in milliseconds
        networkId
      })
    )
  }

  public async getBlockNumberFromDate(
    networkId: string,
    timestamp: number
  ): Promise<BlockDTO> {
    const cachedBlock = await this.blockchainBlocksRepository.findInCache(
      networkId,
      timestamp
    )

    if (cachedBlock === null) {
      const network = this.config.getNetworkEnumFromId(networkId)
      const web3Instance = container
        .resolve<IWeb3Client>('IWeb3JS')
        .getRpcInstance(network)
      const EthDaterInstance = new EthDater(web3Instance)

      const block = EthDaterInstance.getDate(timestamp, true, false)
      return plainToClass(BlockDTO, {
        blockNumber: block.block,
        blockTimestamp: block.timestamp,
        networkId
      })
    }
    return plainToClass(BlockDTO, {
      blockNumber: cachedBlock.blockNumber,
      blockTimestamp: cachedBlock.blockTimestamp,
      networkId: cachedBlock.networkId
    })
  }
}

export default BlockDaterService
