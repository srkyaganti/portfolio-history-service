import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { type IActivity } from './IActivity'

interface IPrepareReportInputDataRequest {
  jobId: string
}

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
