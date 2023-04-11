import {
  WorkflowClient,
  type WorkflowHandleWithFirstExecutionRunId
} from '@temporalio/client'
import { inject, injectable, singleton } from 'tsyringe'
import TemporalConnectionTypes from '../enums/TemporalConnectionTypes'
import {
  WorkflowNames,
  WorkflowTaskQueue,
  WorkflowTrigger
} from '../enums/Workflow'
import { ITemporalConnectionManager } from '../interfaces/ITemporalConnectionManager'
import { type ITemporalWorkflow } from '../interfaces/ITemporalWorkflow'
import { type IWorkflowConfig } from '../interfaces/IWorkflowConfig'

@singleton()
@injectable()
class Workflows implements ITemporalWorkflow {
  private readonly workflows: Record<string, IWorkflowConfig>
  private temporalClient: WorkflowClient
  public constructor(
    @inject('ITemporalConnectionManager')
    private readonly temporalConnectionManager: ITemporalConnectionManager
  ) {
    this.workflows = {
      [WorkflowNames.GENERATE_PORTFOLIO_HISTORY]: {
        taskQueue: WorkflowTaskQueue.PORTFOLIO_HISTORY,
        trigger: WorkflowTrigger.EVENT
      },
      [WorkflowNames.TEST]: {
        taskQueue: WorkflowTaskQueue.DEFAULT,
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

  // NOTE: This is a placeholder to create a workflow config registry to be inject workflows automatically
  public registerWorkflow(name: string, config: IWorkflowConfig): void {
    this.workflows[name] = config
  }

  public getWorkflows(): Record<string, IWorkflowConfig> {
    return this.workflows
  }

  public async pushToQueue(
    workflowName: string,
    args: any[]
  ): Promise<WorkflowHandleWithFirstExecutionRunId> {
    const client = await this.getClient()
    switch (workflowName) {
      case WorkflowNames.GENERATE_PORTFOLIO_HISTORY: {
        return await client.start(workflowName, {
          taskQueue: this.workflows[workflowName].taskQueue,
          // TODO: args[0] is not compile time/unit testable, we need to find a way to make it safe
          workflowId: `${WorkflowNames.GENERATE_PORTFOLIO_HISTORY}_${args[0]}`,
          args
        })
      }
      case WorkflowNames.TEST: {
        return await client.start(workflowName, {
          taskQueue: this.workflows[workflowName].taskQueue,
          workflowId: `${WorkflowNames.TEST}_${args[0]}`,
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
