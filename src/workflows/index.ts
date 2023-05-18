import {
  WorkflowClient,
  type WorkflowHandleWithFirstExecutionRunId
} from '@temporalio/client'
import Config from '../config'
import { JobStatusEnum } from '../enums/Jobs'
import TemporalConnectionTypes from '../enums/TemporalConnectionTypes'
import {
  WorkflowNames,
  WorkflowTaskQueue,
  WorkflowTrigger
} from '../enums/Workflow'
import ErrorCodes from '../errors/ErrorCodes'
import InternalError from '../errors/InternalError'
import TemporalConnectionManager from '../infra/temporal/connection'
import { type IServiceConfig } from '../interfaces/IServiceConfig'
import { type ITemporalConnectionManager } from '../interfaces/ITemporalConnectionManager'
import { type ITemporalWorkflow } from '../interfaces/ITemporalWorkflow'
import { type IWorkflowConfig } from './IWorkflowConfig'

class Workflows implements ITemporalWorkflow {
  private readonly workflows: Record<string, IWorkflowConfig>
  private temporalClient: WorkflowClient
  private readonly temporalConnectionManager: ITemporalConnectionManager
  private readonly config: IServiceConfig
  public constructor() {
    this.temporalConnectionManager = new TemporalConnectionManager()

    this.config = new Config()

    this.workflows = {
      [WorkflowNames.GENERATE_PORTFOLIO_HISTORY]: {
        taskQueue:
          this.config.TEMPORAL_DEFAULT_TASK_QUEUE ??
          WorkflowTaskQueue.PORTFOLIO_HISTORY,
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
        namespace: this.config.TEMPORAL_DEFAULT_NAMESPACE
      })
      return this.temporalClient
    }
    throw new Error('Could not connect to temporal')
  }

  public async getStatus(workflowId: string): Promise<string> {
    const client = await this.getClient()

    const workflowDescription = await client.getHandle(workflowId).describe()

    // const acitivitExecutionInfo = workflowDescription.raw.pendingActivities
    // const taskExecutionInfo = workflowDescription.raw.pendingWorkflowTask

    switch (workflowDescription.status.name) {
      case 'COMPLETED':
        return JobStatusEnum.COMPLETED
      case 'TERMINATED':
      case 'FAILED':
      case 'TIMED_OUT':
        return JobStatusEnum.FAILED
      case 'UNKNOWN':
      case 'UNSPECIFIED':
      case 'RUNNING':
      default:
        return JobStatusEnum.PENDING
    }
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
      default: {
        throw new InternalError(
          'Invalid workflow name',
          ErrorCodes.WORKFLOW_NOT_FOUND
        )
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
