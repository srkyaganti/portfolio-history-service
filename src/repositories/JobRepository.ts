import { type Jobs, type Prisma } from '@prisma/client'
import { inject, injectable, singleton } from 'tsyringe'
import { type JobStatusEnum } from '../enums/Jobs'
import CSPrismaClient from '../infra/database/Prisma'

interface IJobRepository {
  findAll: (args?: Prisma.JobsFindManyArgs) => Promise<Jobs[]>
  findById: (id: string) => Promise<Jobs | null>
  findByHash: (configHash: string) => Promise<Jobs | null>
  create: (job: Prisma.JobsCreateInput) => Promise<Jobs>
  update: (job: Prisma.JobsUpsertArgs) => Promise<Jobs>
}

@injectable()
@singleton()
class JobRepository implements IJobRepository {
  private readonly ormInstance

  constructor (@inject('CSPrismaClient') private readonly ORM: CSPrismaClient) {
    this.ormInstance = ORM.instance
  }

  async findAll (args?: Prisma.JobsFindManyArgs): Promise<Jobs[]> {
    return await this.ormInstance.jobs.findMany(args)
  }

  async findById (id: string): Promise<Jobs | null> {
    return await this.ormInstance.jobs.findUnique({
      where: { id }
    })
  }

  async findByHash (configHash: string): Promise<Jobs | null> {
    return await this.ormInstance.jobs.findUnique({ where: { configHash } })
  }

  async create (job: Prisma.JobsCreateInput): Promise<Jobs> {
    return await this.ormInstance.jobs.create({
      data: job
    })
  }

  async update (job: Prisma.JobsUpsertArgs): Promise<Jobs> {
    return await this.ormInstance.jobs.upsert(job)
  }

  async updateStatus (status: JobStatusEnum, id: string): Promise<Jobs> {
    return await this.ormInstance.jobs.update({
      where: { id },
      data: { status }
    })
  }
}

export {
  JobRepository,
  type IJobRepository
}
