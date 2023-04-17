import 'reflect-metadata'

import Fastify from 'fastify'
import { container } from 'tsyringe'
import { type IGetTokenBalancesActivity } from './activities/interfaces/IGetTokenBalancesActivity'
import { type IGetTokenPricingActivity } from './activities/interfaces/IGetTokenPricingActivity'
import { type IPrepareReportInputDataActivity } from './activities/interfaces/IPrepareReportInputDataActivity'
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

    const resActivity1 = await aPrepareReportInputDataActivity.run({
      data: {
        jobId: '59243396-46e1-4792-a9f0-91ed2e042c79',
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
        fileType: resActivity1.output.fileType
      }
    })

    console.log({ resActivity2 })

    const resActivity3 = await aGetTokenPricingActivity.run({
      data: {
        fileId: resActivity1.output.fileId,
        fileType: resActivity1.output.fileType
      }
    })

    console.log({ resActivity3 })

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
