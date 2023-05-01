import { type IActivity } from './IActivity'

interface ICleanupActivityRequest {
  jobId: string
}

interface ICleanupActivityResponse {
  jobId: string
}

interface ICleanupActivity
  extends IActivity<ICleanupActivityRequest, ICleanupActivityResponse> {}

export type {
  ICleanupActivity,
  ICleanupActivityRequest,
  ICleanupActivityResponse
}
