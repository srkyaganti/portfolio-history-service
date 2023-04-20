import { Prisma, type Jobs } from '@prisma/client'
import { uuid4 } from '@temporalio/workflow'
import { JobStatusEnum } from '../../enums/Jobs'
import { WorkflowNames } from '../../enums/Workflow'
import ErrorCodes from '../../errors/ErrorCodes'
import InternalError from '../../errors/InternalError'
import { type ITemporalWorkflow } from '../../interfaces/ITemporalWorkflow'
import Workflows from '../../workflows'
import { FileService } from '../File/FileService'
import { type IFileService } from '../File/IFileService'
import { type IJobRepository } from './IJobRepository'
import { type IJobService } from './IJobService'
import { JobRepository } from './JobRepository'
import type JobRequestDTO from './JobRequestDTO'

class JobService implements IJobService {
  private readonly jobRepository: IJobRepository
  private readonly fileService: IFileService
  private readonly WorkflowManager: ITemporalWorkflow

  public constructor() {
    this.jobRepository = new JobRepository()
    this.fileService = new FileService()
    this.WorkflowManager = new Workflows()
  }

  public async createJob(job: JobRequestDTO): Promise<Jobs | null> {
    const reqID = uuid4()
    try {
      // ✅                                   # ❌
      // create temporal workflow             # enter request to db
      // get workflow Id                      # create workflow
      // create job in db with workflow id    # update job with workflow id

      // TODO: replace with temporal workflow creation
      const getWorkflowJobId = async (): Promise<string> => {
        try {
          const workflowCreateResponse = await this.WorkflowManager.pushToQueue(
            WorkflowNames.GENERATE_PORTFOLIO_HISTORY,
            [reqID]
          )
          const { workflowId } = workflowCreateResponse
          return workflowId
        } catch (err) {
          console.log({ err })
        }
        throw new InternalError(
          "Couldn't create workflow",
          ErrorCodes.INTERNAL_ERROR
        )
      }

      const jobModel = job.toModel({
        id: reqID,
        status: JobStatusEnum.CREATED
      })
      const createJobResponse = await this.jobRepository.create(jobModel)
      const workflowId = await getWorkflowJobId()

      const updateJobResponse = await this.jobRepository.updateWorkflowId(
        workflowId,
        createJobResponse.id
      )
      if (updateJobResponse === null) {
        throw new InternalError(
          `Could not update workflow id for job id ${createJobResponse.id}`,
          ErrorCodes.INTERNAL_ERROR
        )
      }

      return updateJobResponse
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        console.info(e)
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
