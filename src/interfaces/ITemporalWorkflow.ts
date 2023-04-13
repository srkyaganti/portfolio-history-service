import { type WorkflowHandleWithFirstExecutionRunId } from '@temporalio/client'

interface ITemporalWorkflow {
  // registerWorkflow: (name: string, config: IWorkflowConfig) => void
  // getWorkflows: () => Record<string, IWorkflowConfig>
  pushToQueue: (
    workflowName: string,
    args: any[]
  ) => Promise<WorkflowHandleWithFirstExecutionRunId>
}

export { type ITemporalWorkflow }
