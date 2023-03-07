import type ErrorCodes from './ErrorCodes'

abstract class BaseActivityError extends Error {
  message: string
  errorCode: ErrorCodes

  protected constructor (message: string, errorCode: ErrorCodes) {
    super(message)
    this.message = message
    this.errorCode = errorCode
  }
}

export default BaseActivityError
