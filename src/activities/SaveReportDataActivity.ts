import { JobStatusEnum } from '../enums/Jobs'
import {
  NotificationChannelEnum,
  NotificationEventsEnum
} from '../enums/Notifications'
import ErrorCodes from '../errors/ErrorCodes'
import NonRetryableActivityError from '../errors/NonRetryableActivityError'
import RetryableActivityError from '../errors/RetryableActivityError'
import { type ILogger } from '../logger/ILogger'
import { CSLogger } from '../logger/Logger'
import { BalanceSnapshotService } from '../services/BalanceSnapshot/BalanceSnapshotService'
import { type IBalanceSnapshotService } from '../services/BalanceSnapshot/IBalanceSnapshotService'
import { FileService } from '../services/File/FileService'
import { type IFileService } from '../services/File/IFileService'
import { type IJobService } from '../services/Job/IJobService'
import JobService from '../services/Job/JobService'
import { type INotificationService } from '../services/Notification/INotificationService'
import { NotificationService } from '../services/Notification/NotificationService'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'
import {
  type ISaveReportDataActivity,
  type ISaveReportDataActivityRequest,
  type ISaveReportDataActivityResponse
} from './interfaces/ISaveReportDataActivity'

class SaveReportDataActivity implements ISaveReportDataActivity {
  private readonly jobService: IJobService
  private readonly balanceSnapshotService: IBalanceSnapshotService
  private readonly fileService: IFileService
  private readonly notificationService: INotificationService
  private readonly logger: ILogger
  constructor() {
    this.jobService = new JobService()
    this.balanceSnapshotService = new BalanceSnapshotService()
    this.fileService = new FileService()
    this.logger = new CSLogger()
    this.notificationService = new NotificationService()
  }

  async run(
    input: IActivityRequest<ISaveReportDataActivityRequest>
  ): Promise<IActivityResponse<ISaveReportDataActivityResponse>> {
    const {
      data: { jobId, workflowId }
    } = input

    const jobDetails = await this.jobService.getJobById(jobId)

    if (jobDetails === null) {
      throw new NonRetryableActivityError(
        'Job not found',
        ErrorCodes.JOB_NOT_FOUND
      )
    }

    const snapshots =
      await this.balanceSnapshotService.getBalanceSnapshotsByJobId(jobId)

    const reportData = {
      tenant: jobDetails.tenant,
      subTenantId: jobDetails.subTenantId,
      clientRefId: jobDetails.clientRefId,
      data: (snapshots ?? []).map((snapshot) => ({
        ...snapshot,
        blockNumber: Number(snapshot.blockNumber),
        blockTimestamp: Number(snapshot.blockTimestamp),
        endOfDayTimestamp: Number(snapshot.endOfDayTimestamp),
        startOfDayTimestamp: Number(snapshot.startOfDayTimestamp)
      })),
      jobId: jobDetails.id,
      metadata: jobDetails.metadata,
      // status: jobDetails.status, FIXME: Cannot commit status upfront before updating in DB
      createdAt: jobDetails.createdAt,
      updatedAt: jobDetails.updatedAt
    }

    const fileId = `report_${jobId}_${workflowId}`

    try {
      const saveFileResponse = await this.fileService.saveFile(
        fileId,
        reportData
      )

      if (saveFileResponse !== null) {
        const fileIdUpdateResponse = await this.jobService.updateJobFileId(
          saveFileResponse,
          jobId
        )

        if (fileIdUpdateResponse !== null) {
          await this.jobService.updateJobStatus(JobStatusEnum.COMPLETED, jobId)
        } else {
          throw new RetryableActivityError(
            'Failed to update file id',
            ErrorCodes.INTERNAL_ERROR
          )
        }
      } else {
        throw new RetryableActivityError(
          'Failed to save report',
          ErrorCodes.FAILED_TO_SAVE_FILE
        )
      }

      try {
        await this.notificationService.publishNotification(
          NotificationEventsEnum.PORTFOLIO_HISTORY_REPORT_SUCCESSFUL,
          {
            userId: jobDetails.clientRefId,
            organisationId: jobDetails.subTenantId,
            notificationType: NotificationChannelEnum.PUSH
          }
        )
        await this.notificationService.publishNotification(
          NotificationEventsEnum.PORTFOLIO_HISTORY_REPORT_SUCCESSFUL,
          {
            userId: jobDetails.clientRefId,
            organisationId: jobDetails.subTenantId,
            notificationType: NotificationChannelEnum.SLACK
          }
        )
      } catch (notificationErr) {
        this.logger.error(
          notificationErr,
          `Could not publish ${NotificationEventsEnum.PORTFOLIO_HISTORY_REPORT_SUCCESSFUL} notification`
        )
      }

      return {
        success: true,
        output: {
          reportId: saveFileResponse,
          jobId,
          workflowId
        }
      }
    } catch (fileError) {
      this.logger.error(fileError, 'Error saving file')
      await this.jobService.updateJobStatus(JobStatusEnum.FAILED, jobId)

      return {
        success: false,
        errorCode: ErrorCodes.FAILED_TO_SAVE_FILE
      }
    }
  }
}

export { SaveReportDataActivity }
