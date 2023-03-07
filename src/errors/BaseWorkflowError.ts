import type ErrorCodes from './ErrorCodes'

abstract class BaseWorkflowError extends Error {
  message: string
  errorCode: ErrorCodes

  protected constructor (message: string, errorCode: ErrorCodes) {
    super(message)
    this.message = message
    this.errorCode = errorCode
  }
}

export default BaseWorkflowError
