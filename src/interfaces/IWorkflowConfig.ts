import { type WorkflowTrigger } from '../enums/Workflow'

interface IWorkflowConfig {
  taskQueue: string
  trigger: WorkflowTrigger
  // workflowId: string
  cronExpression?: string
}

export {
  type IWorkflowConfig
}
