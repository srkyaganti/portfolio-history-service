enum WorkflowTrigger {
  EVENT,
  CRON
}

enum WorkflowTaskQueue {
  DEFAULT = 'default',
  PORTFOLIO_HISTORY = 'portfolio-history-task-queue'
}

enum WorkflowNames {
  GENERATE_PORTFOLIO_HISTORY = 'GenerateReportWorkflow'
}

export { WorkflowTrigger, WorkflowTaskQueue, WorkflowNames }
