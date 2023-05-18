import { type Prisma } from '@prisma/client'
import { Expose } from 'class-transformer'
import { v4 as uuid4 } from 'uuid'

class BlockDTO {
  @Expose()
  blockNumber: number

  @Expose()
  blockTimestamp: number

  @Expose()
  networkId: string

  @Expose()
  endOfDayTimestamp?: number

  toModel(
    params?: Partial<Prisma.BlocksCreateInput>
  ): Prisma.BlocksCreateInput {
    if (params?.endOfDayTimestamp === undefined) {
      throw new Error('endOfDayTimestamp is required')
    }

    return {
      id: params?.id ?? uuid4(),
      blockNumber: this.blockNumber,
      blockTimestamp: this.blockTimestamp,
      networkId: this.networkId,
      endOfDayTimestamp: params?.endOfDayTimestamp
    }
  }
}

export { BlockDTO }
