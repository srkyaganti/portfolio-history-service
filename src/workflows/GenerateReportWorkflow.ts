import { proxyActivities } from '@temporalio/workflow';
import {inject, injectable} from "tsyringe";
import {ActivitiesFactory} from "../activities/ActivitiesFactory";

@injectable()
class GenerateReportWorkflow {
  private readonly activities;

  constructor(@inject('ActivitiesFactory') private readonly activitiesFactory: ActivitiesFactory) {
    this.activities = proxyActivities<typeof activitiesFactory.activities>({
      startToCloseTimeout: 1000 * 60 * 60 * 5,
      retry: {
        maximumAttempts: 10,
        nonRetryableErrorTypes: ['NonRetryableActivityError'],
        backoffCoefficient: 2,
      },
    });
  }

  public async execute(jobId: string): Promise<void> {
    const response = await this.activities.prepareReportInputDataActivity({
      data: {
        jobId,
        workflowId: jobId,
      }
    })
    console.log(response)
    console.log('GenerateReportWorkflow.execute() called with jobId: ' + jobId)
  }
}

export { GenerateReportWorkflow }
