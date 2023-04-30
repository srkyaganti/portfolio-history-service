import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { type IActivity } from './IActivity'

interface IGetTokenPricingActivityRequest {
  fileId: string
  fileType: InterActivityFileTypes
  jobId: string
  workflowId: string
}

interface IGetTokenPricingActivityResponse {
  fileId: string
  fileType: InterActivityFileTypes
  jobId: string
  workflowId: string
}

interface IGetTokenPricingActivity
  extends IActivity<
    IGetTokenPricingActivityRequest,
    IGetTokenPricingActivityResponse
  > {}

export type {
  IGetTokenPricingActivity,
  IGetTokenPricingActivityRequest,
  IGetTokenPricingActivityResponse
}
