import md5 from 'md5'
import { JobStatusEnum } from '../../enums/Jobs'
import { type ICreateJobPostRequest } from '../../server/controllers/JobController'

interface Account {
  networkId: number
  address: string
}

interface Config {
  startDate: number
  endDate: number
  accounts: Account[]
}

class JobModel {
  organisationId: string
  config: Record<string, any>
  status: JobStatusEnum
  configHash: string
  workflowId: string

  constructor (data: any) {
    this.organisationId = data.organisationId
    this.config = data.config
    this.status = data.status
    this.configHash = data.configHash
    this.workflowId = data.workflowId
  }
}

class JobDTO {
  organisationId: string
  status?: JobStatusEnum
  config: Config
  configHash: string
  readonly workflowId: string

  constructor (job: ICreateJobPostRequest) {
    this.validate(job)
    this.toDomain(job)
  }

  public toDomain (job: ICreateJobPostRequest): JobDTO {
    this.organisationId = job.organisationId
    this.config = {
      startDate: job.startDate,
      endDate: job.endDate,
      accounts: job.accounts
    }
    this.status = job.status
    this.configHash = this.generateHashForConfig()

    return this
  }

  public validate (job: ICreateJobPostRequest): boolean {
    return true
  }

  private generateHashForConfig (): string {
    return md5(JSON.stringify({ config: this.config, organisationId: this.organisationId }))
  }

  public toModel (params?: { status?: JobStatusEnum, workflowId?: string }): JobModel {
    if (params === undefined) {
      throw new Error('Params are required to create a Job model')
    }
    const { status, workflowId } = params
    return new JobModel({
      organisationId: this.organisationId,
      config: this.config,
      configHash: this.configHash ?? this.generateHashForConfig(),
      status: status ?? JobStatusEnum.CREATED,
      workflowId: this.workflowId ?? workflowId
    })
  }
}

export default JobDTO
