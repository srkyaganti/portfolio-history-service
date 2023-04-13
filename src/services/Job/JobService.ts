import { Prisma, type Jobs } from '@prisma/client'
import { uuid4 } from '@temporalio/workflow'
import { inject, injectable, singleton } from 'tsyringe'
import { JobStatusEnum } from '../../enums/Jobs'
import { WorkflowNames } from '../../enums/Workflow'
import ErrorCodes from '../../errors/ErrorCodes'
import InternalError from '../../errors/InternalError'
import { IFileService } from '../../interfaces/IFileService'
import { type IJobRepository } from '../../interfaces/IJobRepository'
import { type IJobService } from '../../interfaces/IJobService'
import { ITemporalWorkflow } from '../../interfaces/ITemporalWorkflow'
import type JobRequestDTO from './JobRequestDTO'

@injectable()
@singleton()
class JobService implements IJobService {
  public constructor(
    @inject('IJobRepository')
    private readonly jobRepository: IJobRepository,
    @inject('IFileService')
    private readonly fileService: IFileService,

    @inject('ITemporalWorkflow')
    private readonly WorkflowManager: ITemporalWorkflow
  ) {}

  // private async validateHashIsUnique (hash: string): Promise<boolean> {
  //   const job = await this.jobRepository.findByHash(hash)
  //   if (job !== null) {
  //     throw new InternalError('Report with the same configuration already exists', ErrorCodes.DUPLICATE_REQUEST)
  //   }
  //   return true
  // }

  public async createJob(job: JobRequestDTO): Promise<Jobs | null> {
    try {
      // ✅                                   # ❌
      // create temporal workflow             # enter request to db
      // get workflow Id                      # create workflow
      // create job in db with workflow id    # update job with workflow id

      // const hash = job.generateHashForConfig()
      // const validateHashIsUnique = await this.validateHashIsUnique(hash)

      /**
       * TODO: validate
       * - account exists in coinshift_core organisation
       * - organisation coinshift_core reporting limits are not exceeded
       */

      // TODO: replace with temporal workflow creation
      const getWorkflowJobId = async (): Promise<string> => {
        const workflowCreateResponse = await this.WorkflowManager.pushToQueue(
          WorkflowNames.GENERATE_PORTFOLIO_HISTORY,
          [uuid4()]
        )

        console.log({workflowCreateResponse})
        return await new Promise((resolve) =>
          setTimeout(() => {
            resolve(uuid4())
          }, 1500)
        )
      }

      const workflowId = await getWorkflowJobId()

      const jobModel = job.toModel({
        workflowId,
        status: JobStatusEnum.CREATED
      })

      const createJobResponse = await this.jobRepository.create(jobModel)
      return createJobResponse
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code === 'P2002') {
          throw new InternalError(
            'Report with the same configuration already exists',
            ErrorCodes.DUPLICATE_REQUEST
          )
        }
        throw new InternalError(
          'Error creating job. Please try again later.',
          ErrorCodes.INTERNAL_ERROR
        )
      }
      return await Promise.reject(e)
    }
  }

  public async getJobById(id: string): Promise<Jobs | null> {
    return await this.jobRepository.findById(id)
  }

  public async getJobDataById(id: string): Promise<string> {
    const jobDetails = await this.getJobById(id)
    if (jobDetails === null) {
      throw new InternalError('Job not found', ErrorCodes.JOB_NOT_FOUND)
    }

    if (
      jobDetails.status !== JobStatusEnum.COMPLETED ||
      jobDetails.s3FileID === null
    ) {
      throw new InternalError('Job not ready', ErrorCodes.JOB_NOT_READY)
    }

    return await this.fileService.getSignedFileUrl(jobDetails.s3FileID)
  }

  public async getAllJobs(): Promise<Jobs[]> {
    return await this.jobRepository.findAll()
  }

  public async getAllJobsByTenantId(tenantId: string): Promise<Jobs[]> {
    return await this.jobRepository.findAll({
      where: {
        subTenantId: tenantId
      }
    })
  }

  public async getAllPendingJobs(): Promise<Jobs[]> {
    return await this.jobRepository.findAll({
      where: {
        status: JobStatusEnum.PENDING
      }
    })
  }

  public async updateJobFileId(fileId: string, id: string): Promise<Jobs> {
    return await this.jobRepository.updateFileId(fileId, id)
  }

  public async updateJobStatus(
    status: JobStatusEnum,
    id: string
  ): Promise<Jobs> {
    return await this.jobRepository.updateStatus(status, id)
  }
}

export default JobService
