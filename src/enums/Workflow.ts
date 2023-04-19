enum WorkflowTrigger {
  EVENT,
  CRON
}

enum WorkflowTaskQueue {
  DEFAULT = 'default',
  PORTFOLIO_HISTORY = 'portfolio-history'
}

enum WorkflowNames {
  GENERATE_PORTFOLIO_HISTORY = 'GenerateReportWorkflow',
  TEST_WORKFLOW = 'TestWorkflowFunction'
}

export { WorkflowTrigger, WorkflowTaskQueue, WorkflowNames }
