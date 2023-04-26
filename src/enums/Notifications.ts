enum NotificationEventsEnum {
  PORTFOLIO_HISTORY_REPORT_SUBMITTED = 'PORTFOLIO_HISTORY_REPORT_SUBMITTED',
  PORTFOLIO_HISTORY_REPORT_FAILED = 'PORTFOLIO_HISTORY_REPORT_FAILED',
  PORTFOLIO_HISTORY_REPORT_SUCCESSFUL = 'PORTFOLIO_HISTORY_REPORT_SUCCESSFUL'
}

enum NotificationPublisherEnum {
  COINSHIFT_CORE = 'COINSHIFT_CORE'
}

enum NotificationChannelEnum {
  SLACK = 'SLACK',
  PUSH = 'PUSH'
}

export {
  NotificationEventsEnum,
  NotificationPublisherEnum,
  NotificationChannelEnum
}
