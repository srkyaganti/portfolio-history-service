import type BlockDTO from './BlockDTO'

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
