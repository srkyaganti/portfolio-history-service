import type BlockDTO from '../services/BlockchainBlocks/BlockDTO'

interface IBlockDaterService {
  getBlockNumberFromDate: (
    networkId: string,
    timestamp: number
  ) => Promise<BlockDTO>
  getBlockNumbersInRange: (
    networkId: string,
    startDate: number,
    endDate: number
  ) => Promise<BlockDTO[]>
}

export { type IBlockDaterService }
