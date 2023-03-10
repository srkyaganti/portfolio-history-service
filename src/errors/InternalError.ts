import BasePortfolioHistoryServiceError from './BasePortfolioHistoryServiceError'
import type ErrorCodes from './ErrorCodes'

class InternalError extends BasePortfolioHistoryServiceError {
  public constructor (message: string, errorCode: ErrorCodes) {
    super(message, errorCode)
  }

  public getDetails = (): string => {
    // contruct details for error logging
    return `errorCode: ${this.errorCode}, message: ${this.message}`
  }
}

export default InternalError
