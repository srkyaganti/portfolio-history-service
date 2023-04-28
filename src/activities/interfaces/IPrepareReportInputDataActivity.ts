import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { type IActivity } from './IActivity'

interface IPrepareReportInputDataRequest {
  jobId: string
  workflowId: string
}

// TODO: convert this to implement interface IInterActivityFile
// type _PrepareReportInputDataResponse = Record<string, {
//   tokens: string[]
//   accounts: string[]
//   blockNumbers: number[]
// }>

interface IPrepareReportInputDataResponse {
  fileId: string
  fileType: InterActivityFileTypes
  workflowId: string
}

interface IPrepareReportInputDataActivity
  extends IActivity<
    IPrepareReportInputDataRequest,
    IPrepareReportInputDataResponse
  > {}

export type {
  IPrepareReportInputDataRequest,
  IPrepareReportInputDataResponse,
  IPrepareReportInputDataActivity
}
