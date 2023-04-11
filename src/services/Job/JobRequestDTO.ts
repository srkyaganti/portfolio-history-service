import { type Prisma } from '@prisma/client'
import { Expose } from 'class-transformer'
import { IsNotEmpty, IsNumber, ValidateNested } from 'class-validator'
import { v4 as uuid4 } from 'uuid'
import { type CurrencyEnum } from '../../enums/Currency'
import { JobStatusEnum, type JobIntervalEnum } from '../../enums/Jobs'
import { type IAccount } from '../../interfaces/IAccount'
import { type IRequestToken } from '../../interfaces/INetworkTokenRepository'

class JobRequestDTO {
  @Expose()
  @ValidateNested()
  @IsNotEmpty()
  accounts: IAccount[]

  @Expose()
  @IsNumber()
  @IsNotEmpty()
  startDate: number

  @Expose()
  @IsNumber()
  @IsNotEmpty()
  endDate: number

  @Expose()
  currencies: CurrencyEnum[]

  @Expose()
  interval: JobIntervalEnum

  @Expose()
  tokens: { includes: IRequestToken[] }

  @Expose()
  tenant: string

  @Expose()
  subTenantId: string

  @Expose()
  clientRefId: string

  @Expose()
  metadata: any

  // constructor (
  //   accounts: IAccount[],
  //   tokens: IRequestToken[],
  //   startDate: number,
  //   endDate: number,
  //   interval: JobIntervalEnum
  // ) {
  //   this.accounts = accounts
  //   this.startDate = startDate
  //   this.endDate = endDate
  //   this.interval = interval
  //   this.tokens = tokens ?? []
  // }

  // generateHashForConfig (): string {
  //   // TODO: handle reordering of config or fields
  //   return md5(JSON.stringify({
  //     accounts: this.accounts,
  //     tokens: this.tokens.includes.sort((a, b) => `${a.networkId}_${a.address}`.localeCompare(`${b.networkId}_${b.address}`)),
  //     startDate: this.startDate,
  //     endDate: this.endDate,
  //     interval: this.interval
  //   }))
  // }

  toModel(
    params?: Partial<{ workflowId: string; status: JobStatusEnum }>
  ): Prisma.JobsCreateInput {
    const workflowId = params?.workflowId ?? uuid4()
    const status = params?.status ?? JobStatusEnum.CREATED
    const orderedConfig = {
      accounts: this.accounts,
      tokens: this.tokens.includes,
      startDate: this.startDate,
      endDate: this.endDate,
      interval: this.interval,
      currencies: this.currencies,
    }
    // const configHash = this.generateHashForConfig()
    return {
      config: JSON.stringify(orderedConfig, null, 2),
      workflowId,
      status,
      // configHash,
      clientRefId: this.clientRefId,
      subTenantId: this.subTenantId,
      tenant: this.tenant,
      metadata: this.metadata,
    }
  }
}

export default JobRequestDTO
