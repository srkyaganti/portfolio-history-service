import { inject, injectable } from 'tsyringe'
import { type InterActivityFileTypes } from '../enums/InterActivityFileTypes'
import ErrorCodes from '../errors/ErrorCodes'
import { IMultiCallService } from '../interfaces/IMultiCallService'
import { type IActivity } from './interfaces/IActivity'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'

interface IGetTokenBalancesActivityRequest {
  fileId: string
  fileType: InterActivityFileTypes
}

interface IGetTokenBalancesActivityResponse {}

@injectable()
class GetTokenBalancesActivity
  implements
    IActivity<
      IGetTokenBalancesActivityRequest,
      IGetTokenBalancesActivityResponse
    >
{
  constructor(
    @inject('IMultiCallService')
    private readonly multiCallService: IMultiCallService
  ) {}

  public async run(
    i: IActivityRequest<IGetTokenBalancesActivityRequest>
  ): Promise<IActivityResponse<IGetTokenBalancesActivityResponse>> {
    /**
     * for each network
     * - perform tokens x accounts per blockNumber -> Record<blockNumber, [{ token, account }]>
     * - for each blockNumber, chunk the above data into chunks of 1000
     * - filter out chunks that have already been processed
     * - pack each chunk into multicall
     * - perform 10 multicalls at a time using Promise.all
     * - save to db b/w iterations
     */

    return {
      success: false,
      errorCode: ErrorCodes.ACTIVITY_NOT_IMPLEMENTED,
    }
  }
}

export { GetTokenBalancesActivity }
