import { plainToClass } from 'class-transformer'
import { getTime } from 'date-fns'
import EthDater from 'ethereum-block-by-date'
import Web3Client from '../../clients/Web3Client'
import Config from '../../config'
import { BlockDTO } from './BlockDTO'
import { type IBlockDaterService } from './IBlockDaterService'

class BlockDaterService implements IBlockDaterService {
  private readonly config: Config
  constructor() {
    this.config = new Config()
  }

  public async getBlockNumbersInRange(
    networkId: string,
    startDate: number,
    endDate: number
  ): Promise<BlockDTO[]> {
    const formattedStartDate = getTime(startDate)
    const formattedEndDate = getTime(endDate)
    const network = this.config.getNetworkEnumFromId(networkId)

    const web3Instance = new Web3Client().getRpcInstance(network)

    const EthDaterInstance = new EthDater(web3Instance)

    // eslint-disable-next-line @typescript-eslint/await-thenable
    const block = await EthDaterInstance.getEvery(
      'month',
      formattedStartDate,
      formattedEndDate,
      1,
      false, // boolean to get the block after given timestamp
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
}

export default BlockDaterService
