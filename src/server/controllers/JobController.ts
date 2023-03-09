import { type FastifyInstance, type FastifyReply, type FastifyRequest } from 'fastify'
import { inject, injectable, singleton } from 'tsyringe'
import { type JobGranularityEnum, type JobStatusEnum } from '../../enums/Jobs'
import { type IRoute } from '../../interfaces/IRoute'
import JobDTO from '../../services/JobService/JobDTO'
import JobService from '../../services/JobService/JobService'

interface ICreateJobPostRequest {
  organisationId: string
  accounts: Array<{ networkId: number, address: string }>
  startDate: string
  endDate: string
  granularity: JobGranularityEnum
  id: string
  status: JobStatusEnum
}

interface IGetJobByIdRequest {
  id: string
}

@injectable()
@singleton()
class JobController {
  constructor (@inject('IJobService') private readonly jobService: JobService) {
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
    handler: async (request: FastifyRequest<{ Body: ICreateJobPostRequest }>, reply: FastifyReply) => {
      const jobAsDomain = new JobDTO().fromDomain(request.body)
      await this.jobService.createJob(jobAsDomain)
      return await reply.code(201).send({ message: 'Job created' })
    }
  },
  {
    method: 'GET',
    url: '/:id',
    schema: {},
    handler: async (request: FastifyRequest<{ Params: IGetJobByIdRequest }>, reply: FastifyReply) => {
      const response = await this.jobService.getJobById(request.params.id)
      if (response != null) { return await reply.code(200).send(response) }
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
