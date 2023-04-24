import { type Jobs } from '@prisma/client'
import { type JobStatusEnum } from '../../enums/Jobs'
import type JobRequestDTO from './JobRequestDTO'

interface IJobService {
  createJob: (job: JobRequestDTO) => Promise<Jobs | null>
  getJobById: (id: string) => Promise<Jobs | null>
  getJobDataById: (id: string) => Promise<Jobs | { reportUrl: string }>
  getAllJobs: ({
    subTenantId,
    tenant
  }: {
    subTenantId: string
    tenant: string
  }) => Promise<Jobs[]>
  updateJobFileId: (fileId: string, id: string) => Promise<Jobs>
  updateJobStatus: (status: JobStatusEnum, id: string) => Promise<Jobs>
  getAllPendingJobs: () => Promise<Jobs[]>
  getAllJobsBySubTenantId: (tenantId: string) => Promise<Jobs[]>
}
export { type IJobService }
