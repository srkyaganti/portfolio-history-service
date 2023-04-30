import { plainToClass } from 'class-transformer'
import EthDater from 'ethereum-block-by-date'
import Web3Client from '../../clients/Web3Client'
import Config from '../../config'
import DateUtils from '../../utils/dateUtils'
import { BlockDTO } from './BlockDTO'
import { type IBlockDaterService } from './IBlockDaterService'

class BlockDaterService implements IBlockDaterService {
  private readonly config: Config
  private readonly dateUtils: DateUtils
  constructor() {
    this.config = new Config()
    this.dateUtils = new DateUtils()
  }

  public async getBlockNumbersInRange(
    networkId: string,
    startDate: number,
    endDate: number
  ): Promise<BlockDTO[]> {
    const network = this.config.getNetworkEnumFromId(networkId)

    const web3Instance = new Web3Client().getRpcInstance(network)

    const EthDaterInstance = new EthDater(web3Instance)

    // eslint-disable-next-line @typescript-eslint/await-thenable
    const ethDaterResolvedBlocks = await EthDaterInstance.getEvery(
      'month',
      startDate,
      endDate,
      1,
      false, // boolean to get the block after given timestamp
      false
    )

    return ethDaterResolvedBlocks.map((block) => {
      return plainToClass(BlockDTO, {
        blockNumber: block.block,
        blockTimestamp: block.timestamp * 1000, // convert to unix timestamp in milliseconds
        networkId
      })
    })
  }
}

export default BlockDaterService
