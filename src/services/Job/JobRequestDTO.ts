import { type Prisma } from '@prisma/client'
import { Expose } from 'class-transformer'
import { IsNotEmpty, IsNumber, ValidateNested } from 'class-validator'
import { v4 as uuid4 } from 'uuid'
import { type CurrencyEnum } from '../../enums/Currency'
import { JobStatusEnum, type JobIntervalEnum } from '../../enums/Jobs'
import { type IRequestToken } from '../NetworkToken/INetworkTokenRepository'
import { type IAccount } from './IAccount'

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

  @Expose()
  reportSequence: number

  toModel(
    params?: Partial<{
      id: string
      reportSequence: number
      workflowId: string
      status: JobStatusEnum
    }>
  ): Prisma.JobsCreateInput {
    const workflowId = params?.workflowId ?? uuid4()
    const status = params?.status ?? JobStatusEnum.CREATED
    const orderedConfig = {
      accounts: this.accounts,
      tokens: this.tokens.includes,
      startDate: this.startDate,
      endDate: this.endDate,
      interval: this.interval,
      currencies: this.currencies
    }
    return {
      id: params?.id ?? uuid4(),
      config: JSON.parse(JSON.stringify(orderedConfig)),
      workflowId,
      status,
      clientRefId: this.clientRefId,
      subTenantId: this.subTenantId,
      tenant: this.tenant,
      reportSequence: params?.reportSequence ?? 0,
      metadata: JSON.parse(JSON.stringify(this.metadata))
    }
  }
}

export default JobRequestDTO
