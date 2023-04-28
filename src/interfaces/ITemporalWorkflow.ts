import { type WorkflowHandleWithFirstExecutionRunId } from '@temporalio/client'

interface ITemporalWorkflow {
  // registerWorkflow: (name: string, config: IWorkflowConfig) => void
  // getWorkflows: () => Record<string, IWorkflowConfig>
  pushToQueue: (
    workflowName: string,
    args: any[]
  ) => Promise<WorkflowHandleWithFirstExecutionRunId>

  getStatus: (workflowId: string) => Promise<string>
}

export { type ITemporalWorkflow }
