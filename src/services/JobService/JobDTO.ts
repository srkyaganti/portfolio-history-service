import { v4 as uuid4 } from 'uuid'
import { JobStatusEnum } from '../../enums/Jobs'

interface Account {
  networkId: number
  address: string
}

interface Config {
  startDate: number
  endDate: number
  accounts: Account[]
}

class DBJobDTO {
  organisationId: string
  config: Record<string, any>
  status: JobStatusEnum

  constructor (data: any) {
    this.organisationId = data.organisationId
    this.config = data.config
    this.status = data.status
  }
}

class JobDTO {
  private organisationId: string
  private status: JobStatusEnum
  private config: Config

  public fromDomain (job: any): JobDTO {
    this.validate(job)

    this.organisationId = job.organisationId
    this.config = {
      startDate: job.startDate,
      endDate: job.endDate,
      accounts: job.accounts
    }
    this.status = job.status

    return this
  }

  public validate (job: any): boolean {
    // if (!job.organisationId) {
    //   throw new Error('Organisation Id is required')
    // }

    return true
  }

  public toDB (job: any, status?: JobStatusEnum): DBJobDTO {
    return new DBJobDTO({
      id: uuid4(),
      organisationId: job.organisationId,
      config: job.config,
      status: status ?? JobStatusEnum.CREATED
    })
  }
}

export default JobDTO
