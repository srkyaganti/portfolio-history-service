import { type Jobs, type Prisma } from '@prisma/client'
import { type JobStatusEnum } from '../../enums/Jobs'
import PrismaFactory from '../../infra/database/Prisma'
import { type IJobRepository } from './IJobRepository'

class JobRepository implements IJobRepository {
  private readonly ormInstance

  constructor() {
    const PrismaFactoryInstance = new PrismaFactory()
    this.ormInstance = PrismaFactoryInstance.instance
  }

  async findAll(args?: Prisma.JobsFindManyArgs): Promise<Jobs[]> {
    return await this.ormInstance.jobs.findMany(args)
  }

  async findById(id: string): Promise<Jobs | null> {
    return await this.ormInstance.jobs.findUnique({
      where: { id }
    })
  }

  async create(job: Prisma.JobsCreateInput): Promise<Jobs> {
    return await this.ormInstance.jobs.create({
      data: job
    })
  }

  async update(job: Prisma.JobsUpsertArgs): Promise<Jobs> {
    return await this.ormInstance.jobs.upsert(job)
  }

  async updateWorkflowId(workflowId: string, id: string): Promise<Jobs> {
    return await this.ormInstance.jobs.update({
      where: { id },
      data: { workflowId }
    })
  }

  async updateFileId(fileId: string, id: string): Promise<Jobs> {
    return await this.ormInstance.jobs.update({
      where: { id },
      data: { s3FileID: fileId }
    })
  }

  async updateStatus(status: JobStatusEnum, id: string): Promise<Jobs> {
    return await this.ormInstance.jobs.update({
      where: { id },
      data: { status }
    })
  }
}

export { JobRepository }
