import BaseActivityError from './BaseActivityError'
import type ErrorCodes from './ErrorCodes'

class NonRetryableActivityError extends BaseActivityError {
  public constructor (message: string, errorCode: ErrorCodes) {
    super(message, errorCode)
  }
}

export default NonRetryableActivityError
