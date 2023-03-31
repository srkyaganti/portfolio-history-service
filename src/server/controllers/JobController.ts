import { type FastifyInstance, type FastifyReply, type FastifyRequest } from 'fastify'

import { plainToClass } from 'class-transformer'
import { inject, injectable, singleton } from 'tsyringe'
import { type JobGranularityEnum } from '../../enums/Jobs'
import { IJobService } from '../../interfaces/IJobService'
import { type IRoute } from '../../interfaces/IRoute'
import JobRequestDTO from '../../services/Job/JobRequestDTO'

export interface ICreateJobPostRequest {
  organisationId: string
  accounts: Array<{ networkId: string, address: string }>
  startDate: number
  endDate: number
  granularity: JobGranularityEnum
  // // id: string
  // status?: JobStatusEnum
}

interface IGetJobByIdRequest {
  id: string
}

@injectable()
@singleton()
class JobController {
  constructor (
    @inject('IJobService')
    private readonly jobService: IJobService
  ) {
    this.jobService = jobService
  }

  private readonly routes = [{
    method: 'GET',
    url: '/',
    schema: {},
    handler: async (request: FastifyRequest, reply: FastifyReply) => {
      const result = await this.jobService.getAllJobs()
      if (result !== null) {
        return await reply.code(200).send(result)
      }
      return await reply.code(200).send({ message: 'No jobs found' })
    }
  },
  {
    method: 'POST',
    url: '/',
    schema: {},
    handler: async (request: FastifyRequest<{ Body: JobRequestDTO }>, reply: FastifyReply) => {
      const jobObject = plainToClass(JobRequestDTO, request.body)
      const newJob = await this.jobService.createJob(jobObject)

      // TODO: construct JobResponseDTO
      return await reply.code(201).send(newJob)
    }
  },
  {
    method: 'GET',
    url: '/:id',
    schema: {},
    handler: async (request: FastifyRequest<{ Params: IGetJobByIdRequest }>, reply: FastifyReply) => {
      const response = await this.jobService.getJobById(request.params.id)
      if (response !== null) { return await reply.code(200).send(response) }
      return await reply.code(404).send({ message: 'Job not found' })
    }
  },
  {
    method: 'GET',
    url: '/:id/data',
    schema: {},
    handler: async (request: FastifyRequest<{ Params: IGetJobByIdRequest }>, reply: FastifyReply) => {
      const response = await this.jobService.getJobDataById(request.params.id)
      if (response !== null) { return await reply.code(200).send(response) }
      return await reply.code(404).send({ message: 'Job not found' })
    }
  }] as IRoute[]

  public async setupRoutes (server: FastifyInstance, prefix: string): Promise<void> {
    await server.register((_server, _, done) => {
      this.routes.forEach((route) => {
        _server.route({
          method: route.method,
          url: route.url,
          schema: route.schema,
          handler: route.handler
        })
      })

      done()
    }, { prefix })
  }
}

export default JobController
