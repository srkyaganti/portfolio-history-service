import { type BalanceSnapshotDTO } from '../services/BalanceSnapshot/BalanceDTO'

interface IReportData {
  tenant: string
  subTenantId: string
  clientRefId: string
  data: BalanceSnapshotDTO[]
  jobId: string
  metadata: any
}

export type { IReportData }
