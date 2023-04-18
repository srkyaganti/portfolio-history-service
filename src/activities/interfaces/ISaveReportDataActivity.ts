import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { type IActivity } from '../interfaces/IActivity'

interface ISaveReportDataActivityRequest {
  fileId: string
  fileType: InterActivityFileTypes
  jobId: string
  workflowId: string
}

interface ISaveReportDataActivityResponse {
  jobId: string
}

interface ISaveReportDataActivity
  extends IActivity<
    ISaveReportDataActivityRequest,
    ISaveReportDataActivityResponse
  > {}

export type {
  ISaveReportDataActivity,
  ISaveReportDataActivityRequest,
  ISaveReportDataActivityResponse
}
