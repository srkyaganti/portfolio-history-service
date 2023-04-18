import 'reflect-metadata'

import Fastify from 'fastify'
import { container } from 'tsyringe'
import { type IGetTokenBalancesActivity } from './activities/interfaces/IGetTokenBalancesActivity'
import { type IGetTokenPricingActivity } from './activities/interfaces/IGetTokenPricingActivity'
import { type IPrepareReportInputDataActivity } from './activities/interfaces/IPrepareReportInputDataActivity'
import { type ISaveReportDataActivity } from './activities/interfaces/ISaveReportDataActivity'
import injectDependencies from './dependencies'
import { type ITemporalUtils } from './interfaces/ITemporalUtils'
import { type ITemporalWorkers } from './interfaces/ITemporalWorkers'
import { type ILogger } from './logger/ILogger'
import { type RouteController } from './server/controllers/RouteController'

const server = Fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname'
      }
    }
  }
})

/** Inject necessary dependencies into the tsyringe container */
injectDependencies()

/** Run the server! */
;(async (): Promise<void> => {
  const Logger = container.resolve<ILogger>('ILogger')

  try {
    /** Build Temporal Bundle */
    Logger.info('Started building Temporal bundle')
    const temporalUtils = container.resolve<ITemporalUtils>('ITemporalUtils')
    const temporalWorkerHandler =
      container.resolve<ITemporalWorkers>('ITemporalWorkers')
    await temporalUtils.bundle()

    Logger.info('Finished building Temporal bundle')

    server.get('/health', async (request, reply) => {
      return { hello: 'world' }
    })

    // load ENV variables for development environment
    if (process.env.NODE_ENV !== 'production') {
      const dotenv = await import('dotenv')
      dotenv.config()
    }

    // await server.register(jobRoutes, { prefix: '/api/v1/jobs' })

    const routeController =
      container.resolve<RouteController>('IRouteController')
    await routeController.setupRoutes(server)

    await server.listen({ port: 3030 })

    const aPrepareReportInputDataActivity =
      container.resolve<IPrepareReportInputDataActivity>(
        'IPrepareReportInputDataActivity'
      )

    const aGetTokenBalancesActivity =
      container.resolve<IGetTokenBalancesActivity>('IGetTokenBalancesActivity')

    const aGetTokenPricingActivity =
      container.resolve<IGetTokenPricingActivity>('IGetTokenPricingActivity')

    const aSaveReportDataActivity = container.resolve<ISaveReportDataActivity>(
      'ISaveReportDataActivity'
    )

    const resActivity1 = await aPrepareReportInputDataActivity.run({
      data: {
        jobId: '796aec17-44ed-430d-8e15-a88b208f2b66',
        workflowId: 'test-job'
      }
    })
    console.log({ resActivity1 })

    if (resActivity1.output?.fileId == null) {
      throw new Error('fileId is null')
    }

    const resActivity2 = await aGetTokenBalancesActivity.run({
      data: {
        fileId: resActivity1.output.fileId,
        fileType: resActivity1.output.fileType,
        workflowId: resActivity1.output.workflowId
      }
    })

    console.log({ resActivity2 })
    if (resActivity2.output?.jobId == null) {
      throw new Error('jobId is null')
    }

    const resActivity3 = await aGetTokenPricingActivity.run({
      data: {
        jobId: resActivity2.output.jobId,
        fileId: resActivity1.output.fileId,
        fileType: resActivity1.output.fileType,
        workflowId: resActivity2.output.workflowId
      }
    })

    console.log({ resActivity3 })

    if (
      resActivity3.output === undefined ||
      resActivity3.output.jobId === null
    ) {
      throw new Error('jobId is null')
    }

    const resActivity4 = await aSaveReportDataActivity.run({
      data: {
        fileId: resActivity3.output.fileId,
        fileType: resActivity3.output.fileType,
        jobId: resActivity3.output.jobId,
        workflowId: resActivity3.output.workflowId
      }
    })

    console.log({ resActivity4 })

    // const resActivity1 = {
    //   output: {
    //     fileId:
    //       'development/6f0beabd-def7-4655-896a-da3c7ade3e3d_1681461811835_1681461811838.json',
    //     fileType: InterActivityFileTypes.REPORT_INPUT_SNAPSHOT
    //   }
    // }

    await temporalWorkerHandler.initWorkers()
  } catch (err) {
    server.log.error(err)
    process.exit(1)
  }
})().catch((err) => {
  console.log(err)
})

declare module 'fastify' {
  interface FastifyReply {
    timestamp: string
  }
}
