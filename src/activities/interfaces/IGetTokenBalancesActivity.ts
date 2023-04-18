import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { type IActivity } from './IActivity'

interface IGetTokenBalancesActivityRequest {
  fileId: string
  fileType: InterActivityFileTypes
  workflowId: string
}

interface IGetTokenBalancesActivityResponse {
  jobId: string
  workflowId: string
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
