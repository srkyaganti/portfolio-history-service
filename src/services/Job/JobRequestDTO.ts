import { type Prisma } from '@prisma/client'
import { Expose } from 'class-transformer'
import { IsNotEmpty, IsNumber, IsString, ValidateNested } from 'class-validator'
import md5 from 'md5'
import { v4 as uuid4 } from 'uuid'
import { JobStatusEnum, type JobGranularityEnum } from '../../enums/Jobs'
import { type IAccount } from '../../interfaces/IAccount'

class JobRequestDTO {
  @Expose()
  @IsString()
    organisationId: string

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
    granularity: JobGranularityEnum

  constructor (
    organisationId: string,
    accounts: IAccount[],
    startDate: number,
    endDate: number,
    granularity: JobGranularityEnum
  ) {
    this.organisationId = organisationId
    this.accounts = accounts
    this.startDate = startDate
    this.endDate = endDate
    this.granularity = granularity
  }

  generateHashForConfig (): string {
    // TODO: handle reordering of config or fields
    return md5(JSON.stringify({
      accounts: this.accounts,
      startDate: this.startDate,
      endDate: this.endDate,
      organisationId: this.organisationId,
      granularity: this.granularity
    }))
  }

  toModel (params?: Partial<{ workflowId: string, status: JobStatusEnum }>): Prisma.JobsCreateInput {
    const workflowId = params?.workflowId ?? uuid4()
    const status = params?.status ?? JobStatusEnum.CREATED
    const orderedConfig = {
      accounts: this.accounts.sort((a, b) => `${a.networkId}_${a.address}`.localeCompare(`${b.networkId}_${b.address}`)),
      startDate: this.startDate,
      endDate: this.endDate
    }
    const configHash = this.generateHashForConfig()
    return {
      organisationId: this.organisationId,
      config: JSON.stringify(orderedConfig),
      workflowId,
      status,
      configHash
    }
  }
}

export default JobRequestDTO
