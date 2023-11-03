import { proxyActivities } from '@temporalio/workflow'
import { type ActivitiesFactory } from '../activities/ActivitiesFactory'
import ErrorCodes from '../errors/ErrorCodes'
import NonRetryableWorkflowError from '../errors/NonRetryableWorkflowError'
import { type IGenerateReportWorkflow } from './IGenerateReportWorkflow'
import { type IWorkflow } from './IWorkflow'

class GenerateReportWorkflow implements IWorkflow<IGenerateReportWorkflow> {
  private readonly activities
  private readonly activitiesFactory: ActivitiesFactory

  constructor() {
    this.activities = proxyActivities<typeof this.activitiesFactory.activities>(
      {
        startToCloseTimeout: '4h',
        scheduleToCloseTimeout: '4h',
        retry: {
          maximumAttempts: 10,
          nonRetryableErrorTypes: ['NonRetryableActivityError'],
          backoffCoefficient: 2
        }
      }
    )
  }

  public async execute(args: IGenerateReportWorkflow): Promise<void> {
    const jobId = args

    const cleanupActivity = this.activities.cleanupActivity

    try {
      const aPrepareReportInputDataActivity =
        this.activities.prepareReportInputDataActivity

      const aGetTokenBalancesActivity = this.activities.getTokenBalancesActivity

      const aGetTokenPricingActivity = this.activities.getTokenPricingActivity

      const aSaveReportDataActivity = this.activities.saveReportDataActivity

      const resActivity1 = await aPrepareReportInputDataActivity({
        data: {
          jobId
        }
      })

      if (resActivity1.output?.fileId == null) {
        throw new Error('fileId is null')
      }

      const resActivity2 = await aGetTokenBalancesActivity({
        data: {
          fileId: resActivity1.output.fileId,
          fileType: resActivity1.output.fileType,
          workflowId: resActivity1.output.workflowId
        }
      })

      if (resActivity2.output?.jobId == null) {
        throw new Error('jobId is null')
      }

      const resActivity3 = await aGetTokenPricingActivity({
        data: {
          jobId: resActivity2.output.jobId,
          fileId: resActivity1.output.fileId,
          fileType: resActivity1.output.fileType,
          workflowId: resActivity2.output.workflowId
        }
      })

      if (
        resActivity3.output === undefined ||
        resActivity3.output.jobId === null
      ) {
        throw new Error('jobId is null')
      }

      const resActivity4 = await aSaveReportDataActivity({
        data: {
          fileId: resActivity3.output.fileId,
          fileType: resActivity3.output.fileType,
          jobId: resActivity3.output.jobId,
          workflowId: resActivity3.output.workflowId
        }
      })

      console.info(JSON.stringify({ resActivity4 }))
    } catch (error) {
      await cleanupActivity({
        data: {
          jobId
        }
      })
      throw new NonRetryableWorkflowError(
        `GenerateReportWorkflow failed for some reason`,
        ErrorCodes.WORKFLOW_ERROR,
        error
      )
    }
  }
}

async function GenerateReportWorkflowFunction(jobId: string): Promise<void> {
  try {
    const generateReportWorkflow = new GenerateReportWorkflow()
    await generateReportWorkflow.execute(jobId)
  } catch (error) {
    console.error(`GenerateReportWorkflowFunction error:`, error)
  }
}

export { GenerateReportWorkflowFunction as GenerateReportWorkflow }
