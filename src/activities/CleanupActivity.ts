import { JobStatusEnum } from '../enums/Jobs'
import ErrorCodes from '../errors/ErrorCodes'
import NonRetryableActivityError from '../errors/NonRetryableActivityError'
import { type ILogger } from '../logger/ILogger'
import { CSLogger } from '../logger/Logger'
import { type IJobService } from '../services/Job/IJobService'
import JobService from '../services/Job/JobService'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'
import {
  type ICleanupActivity,
  type ICleanupActivityRequest,
  type ICleanupActivityResponse
} from './interfaces/ICleanupActivity'

class CleanupActivity implements ICleanupActivity {
  private readonly jobService: IJobService
  private readonly logger: ILogger
  constructor() {
    this.jobService = new JobService()
    this.logger = new CSLogger()
  }

  async run(
    input: IActivityRequest<ICleanupActivityRequest>
  ): Promise<IActivityResponse<ICleanupActivityResponse>> {
    const { data } = input
    const { jobId } = data

    this.logger.info(`CleanupActivity for job:${jobId}`)
    try {
      await this.jobService.updateJobStatus(JobStatusEnum.FAILED, jobId)
    } catch (err) {
      throw new NonRetryableActivityError(
        `Failed to cleanup job to set status to ${JobStatusEnum.FAILED}`,
        ErrorCodes.FAILED_TO_CLEANUP_JOB
      )
    }

    return {
      success: true,
      output: {
        jobId
      }
    }
  }
}

export { CleanupActivity }
