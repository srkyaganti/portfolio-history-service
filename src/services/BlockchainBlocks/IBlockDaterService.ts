import { type BlockDTO } from './BlockDTO'

interface IBlockDaterService {
  getBlockNumbersInRange: (
    networkId: string,
    startDate: number,
    endDate: number
  ) => Promise<BlockDTO[]>
}

export { type IBlockDaterService }
