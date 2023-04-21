import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { type IActivity } from './IActivity'

interface ISaveReportDataActivityRequest {
  fileId: string
  fileType: InterActivityFileTypes
  jobId: string
  workflowId: string
}

interface ISaveReportDataActivityResponse {
  jobId: string
  reportId: string
  workflowId: string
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
