import { type Jobs } from '@prisma/client'
import { uuid4 } from '@temporalio/workflow'
import { JobStatusEnum } from '../../enums/Jobs'
import {
  NotificationChannelEnum,
  NotificationEventsEnum
} from '../../enums/Notifications'
import { WorkflowNames } from '../../enums/Workflow'
import ErrorCodes from '../../errors/ErrorCodes'
import InternalError from '../../errors/InternalError'
import { type ITemporalWorkflow } from '../../interfaces/ITemporalWorkflow'
import { type ILogger } from '../../logger/ILogger'
import { CSLogger } from '../../logger/Logger'
import Workflows from '../../workflows'
import { FileService } from '../File/FileService'
import { type IFileService } from '../File/IFileService'
import { type INotificationService } from '../Notification/INotificationService'
import { NotificationService } from '../Notification/NotificationService'
import { type IJobRepository } from './IJobRepository'
import { type IJobService } from './IJobService'
import { JobRepository } from './JobRepository'
import type JobRequestDTO from './JobRequestDTO'

class JobService implements IJobService {
  private readonly jobRepository: IJobRepository
  private readonly fileService: IFileService
  private readonly notificationService: INotificationService
  private readonly WorkflowManager: ITemporalWorkflow
  private readonly logger: ILogger
  public constructor() {
    this.jobRepository = new JobRepository()
    this.fileService = new FileService()
    this.WorkflowManager = new Workflows()
    this.logger = new CSLogger()
    this.notificationService = new NotificationService()
  }

  public async getAllJobsBySubTenantId(tenantId: string): Promise<Jobs[]> {
    return await this.jobRepository.findAll({
      where: {
        subTenantId: tenantId
      }
    })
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
          this.logger.error(err, 'Workflow creation error')
          throw new InternalError(
            "Couldn't create workflow",
            ErrorCodes.INTERNAL_ERROR
          )
        }
      }

      const tenantJobs = await this.getAllJobsBySubTenantId(job.subTenantId)

      const jobModel = job.toModel({
        id: reqID,
        status: JobStatusEnum.CREATED,
        reportSequence: tenantJobs.length + 1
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

      try {
        await this.notificationService.publishNotification(
          NotificationEventsEnum.PORTFOLIO_HISTORY_REPORT_PROCESSING,
          {
            userId: job.clientRefId,
            organisationId: job.subTenantId,
            notificationType: NotificationChannelEnum.PUSH
          }
        )

        await this.notificationService.publishNotification(
          NotificationEventsEnum.PORTFOLIO_HISTORY_REPORT_PROCESSING,
          {
            userId: job.clientRefId,
            organisationId: job.subTenantId,
            notificationType: NotificationChannelEnum.SLACK
          }
        )
      } catch (notificationErr) {
        this.logger.error(
          notificationErr,
          `Could not publish ${NotificationEventsEnum.PORTFOLIO_HISTORY_REPORT_PROCESSING} notification`
        )
      }

      return updateJobResponse
    } catch (e) {
      this.logger.error(e, 'error creating job')
      throw new InternalError(
        'Error creating job. Please try again later.',
        ErrorCodes.INTERNAL_ERROR
      )
    }
  }

  public async getJobById(id: string): Promise<Jobs | null> {
    return await this.jobRepository.findById(id)
  }

  public async getJobDataById(
    id: string
  ): Promise<Jobs & { reportUrl: string }> {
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

    const reportUrl = await this.fileService.getSignedFileUrl(
      jobDetails.s3FileID
    )

    return { reportUrl, ...jobDetails }
  }

  public async getAllJobs({
    tenant,
    subTenantId
  }: {
    tenant: string
    subTenantId: string
  }): Promise<Jobs[]> {
    // TODO: validate job status and mark as failed if Workflow Failed
    const allJobs = await this.jobRepository.findAll({
      where: {
        tenant,
        subTenantId
      }
    })
    // const workflowStausPromises: string[] = []

    // // todo: get workflow status and update job status
    // // eslint-disable-next-line no-loops/no-loops
    // for (const job of allJobs) {
    //   const jobStatus = await this.WorkflowManager.getStatus(
    //     job.workflowId as string
    //   )
    //   workflowStausPromises.push(jobStatus)
    // }
    // const workflowStatusResults = await Promise.all(workflowStausPromises)

    return allJobs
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
