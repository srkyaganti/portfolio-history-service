import { type WorkflowHandleWithFirstExecutionRunId } from '@temporalio/client'
import { type IWorkflowConfig } from './IWorkflowConfig'

interface ITemporalWorkflow {
  registerWorkflow: (name: string, config: IWorkflowConfig) => void
  getWorkflows: () => Record<string, IWorkflowConfig>
  pushToQueue: (
    workflowName: string,
    args: any[]
  ) => Promise<WorkflowHandleWithFirstExecutionRunId>
}

export { type ITemporalWorkflow }
