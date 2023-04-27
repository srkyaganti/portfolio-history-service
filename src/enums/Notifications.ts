enum NotificationEventsEnum {
  PORTFOLIO_HISTORY_REPORT_PROCESSING = 'PORTFOLIO_HISTORY_REPORT_PROCESSING',
  PORTFOLIO_HISTORY_REPORT_FAILED = 'PORTFOLIO_HISTORY_REPORT_FAILED',
  PORTFOLIO_HISTORY_REPORT_SUCCESSFUL = 'PORTFOLIO_HISTORY_REPORT_SUCCESSFUL'
}

enum NotificationPublisherEnum {
  COINSHIFT_CORE = 'COINSHIFT_CORE'
}

enum NotificationChannelEnum {
  SLACK = 'slack',
  PUSH = 'push'
}

export {
  NotificationEventsEnum,
  NotificationPublisherEnum,
  NotificationChannelEnum
}
