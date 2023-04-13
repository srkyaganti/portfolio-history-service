import { proxyActivities } from '@temporalio/workflow'
import { inject, injectable, singleton } from 'tsyringe'
import { ActivitiesFactory } from '../activities/ActivitiesFactory'
import { type IGenerateReportWorkflow } from './IGenerateReportWorkflow'
import { type IWorkflow } from './IWorkflow'

@singleton()
@injectable()
class GenerateReportWorkflow implements IWorkflow<IGenerateReportWorkflow> {
  private readonly activities

  constructor(
    @inject('ActivitiesFactory')
    private readonly activitiesFactory: ActivitiesFactory
  ) {
    this.activities = proxyActivities<typeof activitiesFactory.activities>({
      startToCloseTimeout: 1000 * 60 * 60 * 5,
      retry: {
        maximumAttempts: 10,
        nonRetryableErrorTypes: ['NonRetryableActivityError'],
        backoffCoefficient: 2
      }
    })
  }

  public async execute(args: IGenerateReportWorkflow): Promise<void> {
    const { jobId } = args

    const response = await this.activities.prepareReportInputDataActivity({
      data: {
        jobId,
        workflowId: jobId
      }
    })
    console.log({ response })
  }
}

export { GenerateReportWorkflow }
