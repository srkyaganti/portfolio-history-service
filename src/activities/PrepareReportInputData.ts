/**
 * NOTE: Here report refers to getting balances from chain and prices from pricing-service
 * for given accounts, token settings and time range with given granularity.
 */
import { type IActivity } from './interfaces/IActivity'
import { injectable } from 'tsyringe'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'
import ErrorCodes from '../errors/ErrorCodes'
import { type IPostNewJobRequest } from '../server/controllers/JobController'
import { type InterActivityFileTypes } from '../enums/InterActivityFileTypes'

/**
 * usable fields, others should not be used
 * TODO: may be create another interface to enforce the above statement
 *
 *   tokens: {
 *     includes: Array<{ address: string, networkId: string }>
 *   }
 *   accounts: Array<{ address: string, networkId: string, accountRefId: string }>
 *   startDate: number
 *   endDate: number
 *   interval: JobIntervalEnum
 *   currencies: AllowedCurrenciesEnum[]
 */
interface PrepareReportInputDataRequest extends IPostNewJobRequest {

}

// TODO: convert this to implement interface IInterActivityFile
type _PrepareReportInputDataResponse = Record<string, {
  tokens: string[]
  accounts: string[]
  blockNumbers: number[]
}>

interface PrepareReportInputDataResponse {
  fileId: string
  fileType: InterActivityFileTypes
}

@injectable()
class PrepareReportInputData implements IActivity<PrepareReportInputDataRequest, PrepareReportInputDataResponse> {
  public async run (i: IActivityRequest<PrepareReportInputDataRequest>): Promise<IActivityResponse<PrepareReportInputDataResponse>> {
    /**
     * Reponsibilities
     * 1. get block number for time range for each network
     * 2. get token addresses for each network, honor includes, excludes
     * 3. transform the above data into a file
     * 4. package the file and store it in a file store
     * 5. return the file id and type
     */

    return {
      success: false,
      errorCode: ErrorCodes.ACTIVITY_NOT_IMPLEMENTED
    }
  }
}
