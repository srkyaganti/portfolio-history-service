import { type Prisma } from '@prisma/client'
import { plainToClass } from 'class-transformer'
import {
  type FastifyInstance,
  type FastifyReply,
  type FastifyRequest
} from 'fastify'
import { type JobStatusEnum } from '../../enums/Jobs'

import { type IRoute } from '../../interfaces/IRoute'
import { type IJobService } from '../../services/Job/IJobService'
import JobRequestDTO from '../../services/Job/JobRequestDTO'
import JobService from '../../services/Job/JobService'
import {
  type IGetJobByIdRequest,
  type IPostNewJobRequest
} from './IJobController'

class JobController {
  private readonly jobService: IJobService
  constructor() {
    this.jobService = new JobService()
  }

  private readonly routes = [
    {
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
      handler: async (
        request: FastifyRequest<{ Body: IPostNewJobRequest }>,
        reply: FastifyReply
      ) => {
        const jobObject = plainToClass(JobRequestDTO, request.body, {
          enableCircularCheck: true,
          excludeExtraneousValues: true,
          excludePrefixes: ['_']
        })
        try {
          const newJob = await this.jobService.createJob(jobObject)
          return await reply.code(201).send(newJob)
        } catch (createJobError) {
          return await reply
            .code(500)
            .send({ message: 'internal error', error: createJobError })
        }

        // TODO: construct JobResponseDTO
      }
    },
    {
      method: 'GET',
      url: '/:id',
      schema: {},
      handler: async (
        request: FastifyRequest<{ Params: IGetJobByIdRequest }>,
        reply: FastifyReply
      ) => {
        const response = await this.jobService.getJobById(request.params.id)
        if (response !== null) {
          return await reply.code(200).send(response)
        }
        return await reply.code(404).send({ message: 'Job not found' })
      }
    },
    {
      method: 'GET',
      url: '/:id/data',
      schema: {},
      handler: async (
        request: FastifyRequest<{ Params: IGetJobByIdRequest }>,
        reply: FastifyReply
      ) => {
        const response = await this.jobService.getJobDataById(request.params.id)
        if (response !== null) {
          return await reply.code(200).send(response)
        }
        return await reply.code(404).send({ message: 'Job not found' })
      }
    },
    {
      method: 'PUT',
      url: '/:id',
      schema: {},
      handler: async (
        request: FastifyRequest<{
          Params: IGetJobByIdRequest
          Body: Pick<Prisma.JobsUpdateInput, 'status'>
        }>,
        reply: FastifyReply
      ) => {
        const { status } = request.body
        if (status === null) {
          return await reply.code(400).send({ message: 'Status is required' })
        }

        const response = await this.jobService.updateJobStatus(
          status as JobStatusEnum,
          request.params.id
        )
        if (response !== null) {
          return await reply.code(200).send(response)
        }
        return await reply.code(404).send({ message: 'Job not found' })
      }
    }
  ] as IRoute[]

  public async setupRoutes(
    server: FastifyInstance,
    prefix: string
  ): Promise<void> {
    await server.register(
      (_server, _, done) => {
        this.routes.forEach((route) => {
          _server.route({
            method: route.method,
            url: route.url,
            schema: route.schema,
            handler: route.handler
          })
        })

        done()
      },
      { prefix }
    )
  }
}

export default JobController
