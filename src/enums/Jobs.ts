enum AllowedTenantsEnum {
  COINSHIFT_CORE = 'COINSHIFT_CORE',
  DEFAULT = 'DEFAULT',
}

enum AllowedCurrenciesEnum {
  USD = 'USD',
  // EUR = 'EUR',
  // GBP = 'GBP',
  // JPY = 'JPY',
  // INR = 'INR',
}

enum JobStatusEnum {
  CREATED = 'CREATED',
  PENDING = 'PENDING',
  RUNNING = 'RUNNING',
  COMPLETED = 'COMPLETED',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}

enum JobIntervalEnum {
  YEARLY = 'YEARLY',
  QUARTERLY = 'QUARTERLY',
  MONTHLY = 'MONTHLY',
  WEEKLY = 'WEEKLY',
  DAILY = 'DAILY',
}

export {
  JobStatusEnum,
  JobIntervalEnum,
  AllowedTenantsEnum,
  AllowedCurrenciesEnum
}
