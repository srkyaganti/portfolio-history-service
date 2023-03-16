import { Expose } from 'class-transformer'

class BlockDTO {
  @Expose()
    blockNumber: number

  @Expose()
    timestamp: number

  @Expose()
    networkId: string
}

export default BlockDTO
