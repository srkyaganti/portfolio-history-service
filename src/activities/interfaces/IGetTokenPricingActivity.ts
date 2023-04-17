import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { type IActivity } from './IActivity'

interface IGetTokenPricingActivityRequest {
  fileId: string
  fileType: InterActivityFileTypes
}

interface IGetTokenPricingActivityResponse {
  fileId: string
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
