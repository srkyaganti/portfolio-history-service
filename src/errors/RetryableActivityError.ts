import BaseActivityError from './BaseActivityError'
import type ErrorCodes from './ErrorCodes'

class RetryableActivityError extends BaseActivityError {
  public constructor (message: string, errorCode: ErrorCodes) {
    super(message, errorCode)
  }
}

export default RetryableActivityError
