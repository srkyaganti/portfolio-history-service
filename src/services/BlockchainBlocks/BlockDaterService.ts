import { plainToClass } from 'class-transformer'
import EthDater from 'ethereum-block-by-date'
import Web3Client from '../../clients/Web3Client'
import Config from '../../config'
import ErrorCodes from '../../errors/ErrorCodes'
import RetryableActivityError from '../../errors/RetryableActivityError'
import { type ILogger } from '../../logger/ILogger'
import { CSLogger } from '../../logger/Logger'
import DateUtils from '../../utils/dateUtils'
import { BlockDTO } from './BlockDTO'
import { type IBlockDaterService } from './IBlockDaterService'

class BlockDaterService implements IBlockDaterService {
  private readonly config: Config
  private readonly dateUtils: DateUtils
  private readonly logger: ILogger
  constructor() {
    this.config = new Config()
    this.dateUtils = new DateUtils()
    this.logger = new CSLogger()
  }

  public async getBlockNumbersInRange(
    networkId: string,
    startDate: number,
    endDate: number
  ): Promise<BlockDTO[]> {
    const network = this.config.getNetworkEnumFromId(networkId)

    const web3Instance = new Web3Client().getRpcInstance(network)

    const EthDaterInstance = new EthDater(web3Instance)

    try {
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
    } catch (blockResolutionError) {
      this.logger.error(
        blockResolutionError,
        `Could not resolve block for startDate:${startDate} endDate:${endDate} on network ${networkId}`
      )
      throw new RetryableActivityError(
        `Could not resolve block for startDate:${startDate} endDate:${endDate} on network ${networkId}`,
        ErrorCodes.BLOCK_RESOLUTION_ERROR
      )
    }
  }

  public async getBlockNumberForDate(
    networkId: string,
    timestamp: number
  ): Promise<BlockDTO> {
    const network = this.config.getNetworkEnumFromId(networkId)
    const web3Instance = new Web3Client().getRpcInstance(network)

    const EthDaterInstance = new EthDater(web3Instance)

    try {
      // eslint-disable-next-line @typescript-eslint/await-thenable
      const resolvedBlock = await EthDaterInstance.getDate(
        timestamp,
        false,
        false
      )
      return plainToClass(BlockDTO, resolvedBlock)
    } catch (blockResolutionError) {
      this.logger.error(
        blockResolutionError,
        `Could not resolve block for timestamp:${timestamp} on network ${networkId}`
      )
      throw new RetryableActivityError(
        `Could not resolve block for timestamp ${timestamp} on network ${networkId}`,
        ErrorCodes.BLOCK_RESOLUTION_ERROR
      )
    }
  }
}

export default BlockDaterService
