import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { type IActivity } from './IActivity'

interface IGetTokenBalancesActivityRequest {
  fileId: string
  fileType: InterActivityFileTypes
}

interface IGetTokenBalancesActivityResponse {
  jobId: string
}

interface IGetTokenBalancesActivity
  extends IActivity<
    IGetTokenBalancesActivityRequest,
    IGetTokenBalancesActivityResponse
  > {}

export type {
  IGetTokenBalancesActivity,
  IGetTokenBalancesActivityRequest,
  IGetTokenBalancesActivityResponse
}
