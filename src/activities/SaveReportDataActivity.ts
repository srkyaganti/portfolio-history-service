import { JobStatusEnum } from '../enums/Jobs'
import ErrorCodes from '../errors/ErrorCodes'
import { BalanceSnapshotService } from '../services/BalanceSnapshot/BalanceSnapshotService'
import { type IBalanceSnapshotService } from '../services/BalanceSnapshot/IBalanceSnapshotService'
import { FileService } from '../services/File/FileService'
import { type IFileService } from '../services/File/IFileService'
import { type IJobService } from '../services/Job/IJobService'
import JobService from '../services/Job/JobService'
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
  constructor() {
    this.jobService = new JobService()
    this.balanceSnapshotService = new BalanceSnapshotService()
    this.fileService = new FileService()
  }

  async run(
    input: IActivityRequest<ISaveReportDataActivityRequest>
  ): Promise<IActivityResponse<ISaveReportDataActivityResponse>> {
    const {
      data: { jobId, workflowId }
    } = input

    const jobDetails = await this.jobService.getJobById(jobId)

    if (jobDetails === null) {
      throw new Error('Job not found')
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
        endOfDayTimestamp: Number(snapshot.endOfDayTimestamp)
      })),
      jobId: jobDetails.id,
      metadata: jobDetails.metadata,
      // status: jobDetails.status, FIXME: Cannot commit status upfront before updating in DB
      createdAt: jobDetails.createdAt,
      updatedAt: jobDetails.updatedAt
    }

    const fileId = `report_${jobId}_${workflowId}`
    const saveFileResponse = await this.fileService.saveFile(fileId, reportData)

    let jobStatusResponse

    if (saveFileResponse !== null) {
      const fileIdUpdateResponse = await this.jobService.updateJobFileId(
        saveFileResponse,
        jobId
      )
      if (fileIdUpdateResponse !== null) {
        jobStatusResponse = await this.jobService.updateJobStatus(
          JobStatusEnum.COMPLETED,
          jobId
        )
      }
    } else {
      jobStatusResponse = await this.jobService.updateJobStatus(
        JobStatusEnum.FAILED,
        jobId
      )
    }

    console.log({ jobStatusResponse })

    return {
      success: false,
      errorCode: ErrorCodes.ACTIVITY_NOT_IMPLEMENTED
    }
  }
}

export { SaveReportDataActivity }
