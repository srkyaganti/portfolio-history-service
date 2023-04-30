import type ErrorCodes from './ErrorCodes'

abstract class BaseWorkflowError extends Error {
  message: string
  errorCode: ErrorCodes
  error: any

  protected constructor(message: string, errorCode: ErrorCodes, error: any) {
    super(message)
    this.message = message
    this.errorCode = errorCode
    this.error = error
  }
}

export default BaseWorkflowError
