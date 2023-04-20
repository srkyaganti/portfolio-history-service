import BaseWorkflowError from './BaseWorkflowError'
import type ErrorCodes from './ErrorCodes'

class RetryableWorkflowError extends BaseWorkflowError {
  public constructor(message: string, errorCode: ErrorCodes, error: any) {
    super(message, errorCode, error)
  }
}

export default RetryableWorkflowError
