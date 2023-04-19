import {
  WorkflowClient,
  type WorkflowHandleWithFirstExecutionRunId
} from '@temporalio/client'
import { uuid4 } from '@temporalio/workflow'
import TemporalConnectionTypes from '../enums/TemporalConnectionTypes'
import {
  WorkflowNames,
  WorkflowTaskQueue,
  WorkflowTrigger
} from '../enums/Workflow'
import TemporalConnectionManager from '../infra/temporal/connection'
import { type ITemporalConnectionManager } from '../interfaces/ITemporalConnectionManager'
import { type ITemporalWorkflow } from '../interfaces/ITemporalWorkflow'
import { type IWorkflowConfig } from './IWorkflowConfig'

class Workflows implements ITemporalWorkflow {
  private readonly workflows: Record<string, IWorkflowConfig>
  private temporalClient: WorkflowClient
  private readonly temporalConnectionManager: ITemporalConnectionManager

  public constructor() {
    this.temporalConnectionManager = new TemporalConnectionManager()

    this.workflows = {
      [WorkflowNames.GENERATE_PORTFOLIO_HISTORY]: {
        taskQueue: WorkflowTaskQueue.PORTFOLIO_HISTORY,
        trigger: WorkflowTrigger.EVENT
      },
      [WorkflowNames.TEST_WORKFLOW]: {
        taskQueue: WorkflowTaskQueue.PORTFOLIO_HISTORY,
        trigger: WorkflowTrigger.EVENT
      }
    }
  }

  private async getClient(): Promise<WorkflowClient> {
    if (this.temporalClient !== undefined && this.temporalClient !== null)
      return this.temporalClient

    const connection = await this.temporalConnectionManager.getConnection(
      TemporalConnectionTypes.DEFAULT
    )

    if (connection !== null) {
      this.temporalClient = new WorkflowClient({
        connection: connection as any,
        namespace: WorkflowTaskQueue.DEFAULT
      })
      return this.temporalClient
    }
    throw new Error('Could not connect to temporal')
  }

  public async pushToQueue(
    workflowName: string,
    args: any[]
  ): Promise<WorkflowHandleWithFirstExecutionRunId> {
    const client = await this.getClient()
    switch (workflowName) {
      case WorkflowNames.GENERATE_PORTFOLIO_HISTORY: {
        return await client.start(workflowName, {
          // TODO: args[0] is not compile time/unit testable, we need to find a way to make it safe
          taskQueue: this.workflows[workflowName].taskQueue,
          workflowId: `${workflowName}_${args[0]}`,
          args
        })
      }
      case WorkflowNames.TEST_WORKFLOW: {
        return await client.start(workflowName, {
          taskQueue: this.workflows[workflowName].taskQueue,
          workflowId: `${workflowName}_${uuid4()}`,
          args
        })
      }
      default: {
        throw new Error('Invalid workflow name')
      }
    }
  }

  public initCronJobs(): void {
    Object.values(this.workflows)
      .filter(
        (workflow) =>
          workflow.trigger === WorkflowTrigger.CRON && workflow.cronExpression
      )
      .forEach((workflow) => {
        // TODO: Implement cron jobs trigger
      })
  }
}

export default Workflows
