import { inject, injectable } from 'tsyringe'
import { JobStatusEnum } from '../enums/Jobs'
import ErrorCodes from '../errors/ErrorCodes'
import { IBalanceSnapshotService } from '../services/BalanceSnapshot/IBalanceSnapshotService'
import { IFileService } from '../services/File/IFileService'
import { IJobService } from '../services/Job/IJobService'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'
import {
  type ISaveReportDataActivity,
  type ISaveReportDataActivityRequest,
  type ISaveReportDataActivityResponse
} from './interfaces/ISaveReportDataActivity'

@injectable()
class SaveReportDataActivity implements ISaveReportDataActivity {
  constructor(
    @inject('IJobService')
    private readonly jobService: IJobService,
    @inject('IBalanceSnapshotService')
    private readonly balanceSnapshotService: IBalanceSnapshotService,
    @inject('IFileService')
    private readonly fileService: IFileService
  ) {}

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
