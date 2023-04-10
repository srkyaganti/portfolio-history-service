enum WorkflowTrigger {
  EVENT,
  CRON
}

enum WorkflowTaskQueue {
  DEFAULT = 'default',
  PORTFOLIO_HISTORY = 'portfolio-history'
}

enum WorkflowNames {
  GENERATE_PORTFOLIO_HISTORY = 'generate-portfolio-history',
  TEST = 'TEST'
}

export {
  WorkflowTrigger,
  WorkflowTaskQueue,
  WorkflowNames
}
