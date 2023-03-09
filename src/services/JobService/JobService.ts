import { type Jobs } from '@prisma/client'
import { inject, injectable, singleton } from 'tsyringe'
import { JobStatusEnum } from '../../enums/Jobs'
import { IJobRepository } from '../../repositories/JobRepository'
import JobDTO from './JobDTO'

@injectable()
@singleton()
class JobService {
  private readonly jobRepository

  public constructor (@inject('IJobRepository') private readonly _jobRepository: IJobRepository) {
    this.jobRepository = _jobRepository
  };

  public async createJob (job: JobDTO): Promise<Jobs | null> {
    try {
      // ✅
      // create temporal workflow
      // get workflow Id
      // create job in db with workflow id

      // ❌
      // enter request to db
      // create workflow
      // update job with workflow id

      // JobMapper.toDomain(job)
      // validate

      const jobDbDTO = new JobDTO().toDB(job)
      const createJobResponse = await this.jobRepository.create(jobDbDTO)
      return createJobResponse
    } catch (e) {
      // todo: never ever use console.log in production
      console.log({ error: e }) // throw well defined errors
      return await Promise.resolve(null)
    }
  }

  public async getJobById (id: string): Promise<Jobs | null> {
    return await this.jobRepository.findById({
      where: {
        id
      }
    })
  }

  public async getAllJobs (): Promise<Jobs[]> {
    return await this.jobRepository.findAll({})
  }

  public async getAllJobsByOrgId (orgId: string): Promise<Jobs[]> {
    return await this.jobRepository.findAll({
      where: {
        organisationId: orgId
      }
    })
  }

  public async getAllPendingJobs (): Promise<Jobs[]> {
    return await this.jobRepository.findAll({
      where: {
        status: JobStatusEnum.PENDING
      }
    })
  }
}

export default JobService
