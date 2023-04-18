import 'reflect-metadata'

import Fastify from 'fastify'
import { container } from 'tsyringe'

import { getTimezoneOffset } from 'date-fns-tz'
import { injectDependencies } from './dependencies'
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

    const gg = getTimezoneOffset('UTC')
    console.log({ gg })

    // load ENV variables for development environment
    if (process.env.NODE_ENV !== 'production') {
      const dotenv = await import('dotenv')
      dotenv.config()

      // run some dummies
      // await dummyDriver('62a161e1-7466-487d-8029-5a3320fd753a')
    }

    // await server.register(jobRoutes, { prefix: '/api/v1/jobs' })

    const routeController =
      container.resolve<RouteController>('IRouteController')
    await routeController.setupRoutes(server)

    await server.listen({ port: 3030 })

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
