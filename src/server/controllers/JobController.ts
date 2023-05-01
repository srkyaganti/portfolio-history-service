import { type Prisma } from '@prisma/client'
import { type HttpStatusCode } from 'axios'
import { plainToClass } from 'class-transformer'
import {
  type FastifyInstance,
  type FastifyReply,
  type FastifyRequest
} from 'fastify'
import { type JobStatusEnum } from '../../enums/Jobs'
import {
  NotificationChannelEnum,
  NotificationEventsEnum
} from '../../enums/Notifications'

import { type IRoute } from '../../interfaces/IRoute'
import { type ILogger } from '../../logger/ILogger'
import { CSLogger } from '../../logger/Logger'
import { type IJobService } from '../../services/Job/IJobService'
import JobRequestDTO from '../../services/Job/JobRequestDTO'
import JobService from '../../services/Job/JobService'
import { NotificationService } from '../../services/Notification/NotificationService'
import {
  type IGetJobByIdRequest,
  type IPostNewJobRequest
} from './IJobController'

class JobController {
  private readonly jobService: IJobService
  private readonly notificationService: NotificationService
  private readonly logger: ILogger

  constructor() {
    this.jobService = new JobService()
    this.notificationService = new NotificationService()
    this.logger = new CSLogger()
  }

  private decorateResponse(payload: any, code: HttpStatusCode): any {
    return {
      data: payload,
      code
    }
  }

  private readonly routes = [
    {
      method: 'POST',
      url: '/notification',
      schema: {},
      handler: async () => {
        const job = await require('./dummyJob.json')

        await this.notificationService.publishNotification(
          NotificationEventsEnum.PORTFOLIO_HISTORY_REPORT_PROCESSING,
          {
            userId: job.clientRefId,
            user: {
              id: job.clientRefId
            },
            organisationId: job.subTenantId,
            notificationType: NotificationChannelEnum.PUSH
          }
        )
      }
    },
    {
      method: 'GET',
      url: '/',
      schema: {},
      handler: async (
        request: FastifyRequest<{
          Querystring: { tenant: string; subTenantId: string }
        }>,
        reply: FastifyReply
      ) => {
        const { subTenantId, tenant } = request.query
        if (
          tenant === undefined ||
          subTenantId === undefined ||
          tenant === '' ||
          subTenantId === ''
        ) {
          return await reply.code(400).send(
            this.decorateResponse(
              {
                message: 'Query params `tenant` and `subTenantId` are required'
              },
              400
            )
          )
        }
        const result = await this.jobService.getAllJobs({
          tenant,
          subTenantId
        })
        if (result !== null) {
          return await reply.code(200).send(this.decorateResponse(result, 200))
        }
        return await reply
          .code(400)
          .send(this.decorateResponse({ message: 'No jobs found' }, 400))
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
          return await reply.code(201).send(this.decorateResponse(newJob, 200))
        } catch (createJobError) {
          this.logger.error(createJobError, 'create job error')
          return await reply
            .code(500)
            .send(
              this.decorateResponse(
                { message: 'internal error', error: createJobError },
                500
              )
            )
        }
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
        const response = await this.jobService.getJobDataById(request.params.id)
        if (response !== null) {
          return await reply
            .code(200)
            .send(this.decorateResponse(response, 200))
        }
        return await reply
          .code(404)
          .send(
            this.decorateResponse(
              { message: `Job ${request.params.id} not found` },
              404
            )
          )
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
          return await reply
            .code(400)
            .send(this.decorateResponse({ message: 'Status is required' }, 400))
        }

        const response = await this.jobService.updateJobStatus(
          status as JobStatusEnum,
          request.params.id
        )
        if (response !== null) {
          return await reply
            .code(200)
            .send(this.decorateResponse(response, 200))
        }
        return await reply
          .code(404)
          .send(
            this.decorateResponse(
              { message: `Job ${request.params.id} not found` },
              404
            )
          )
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
