import type ErrorCodes from './ErrorCodes'

abstract class BasePortfolioHistoryServiceError extends Error {
  readonly errorCode: ErrorCodes

  protected constructor (message: string, errorCode: ErrorCodes) {
    super(message)
    this.errorCode = errorCode
  }

  abstract getDetails: () => string
}

export default BasePortfolioHistoryServiceError
