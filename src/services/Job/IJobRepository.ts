import { type Jobs, type Prisma } from '@prisma/client'
import { type JobStatusEnum } from '../../enums/Jobs'

interface IJobRepository {
  findAll: (args?: Prisma.JobsFindManyArgs) => Promise<Jobs[]>
  findById: (id: string) => Promise<Jobs | null>
  // findByHash: (configHash: string) => Promise<Jobs | null>
  create: (job: Prisma.JobsCreateInput) => Promise<Jobs>
  update: (job: Prisma.JobsUpsertArgs) => Promise<Jobs>
  updateWorkflowId: (workflowId: string, id: string) => Promise<Jobs>
  updateFileId: (fileId: string, id: string) => Promise<Jobs>
  updateStatus: (status: JobStatusEnum, id: string) => Promise<Jobs>
}
export { type IJobRepository }
