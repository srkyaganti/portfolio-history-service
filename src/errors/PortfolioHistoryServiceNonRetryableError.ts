import BasePortfolioHistoryServiceError from './BasePortfolioHistoryServiceError'
import type ErrorCodes from './ErrorCodes'

class PortfolioHistoryServiceNonRetryableError extends BasePortfolioHistoryServiceError {
  public constructor (message: string, errorCode: ErrorCodes) {
    super(message, errorCode)
  }

  /**
   * @returns {string} details for error logging
   */
  public getDetails = (): string => {
    // contruct details for error logging
    return `errorCode: ${this.errorCode}, message: ${this.message}`
  }
}

export default PortfolioHistoryServiceNonRetryableError
