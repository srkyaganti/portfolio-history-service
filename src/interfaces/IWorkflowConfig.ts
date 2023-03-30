import { type WorkflowTrigger } from '../enums/Workflow'

interface IWorkflowConfig {
  taskQueue: string
  trigger: WorkflowTrigger
  cronExpression?: string
  workflowId: string
}

export {
  type IWorkflowConfig
}
