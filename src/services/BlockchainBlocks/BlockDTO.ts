import { Expose } from 'class-transformer'

class BlockDTO {
  @Expose()
    blockNumber: number

  @Expose()
    blockTimestamp: number

  @Expose()
    networkId: string
}

export default BlockDTO
