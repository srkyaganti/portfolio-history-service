import BaseWorkflowError from './BaseWorkflowError'
import type ErrorCodes from './ErrorCodes'

class NonRetryableWorkflowError extends BaseWorkflowError {
  public constructor (message: string, errorCode: ErrorCodes) {
    super(message, errorCode)
  }
}

export default NonRetryableWorkflowError
