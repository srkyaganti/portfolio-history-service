import { type Jobs } from '@prisma/client'
import { type JobStatusEnum } from '../enums/Jobs'
import type JobDTO from '../services/Job/JobDTO'

interface IJobService {
  createJob: (job: JobDTO) => Promise<Jobs | null>
  getJobById: (id: string) => Promise<Jobs | null>
  getAllJobs: () => Promise<Jobs[]>
  updateJobStatus: (status: JobStatusEnum, id: string) => Promise<Jobs>
  getAllPendingJobs: () => Promise<Jobs[]>
  getAllJobsByOrgId: (orgId: string) => Promise<Jobs[]>
}
export { type IJobService }
