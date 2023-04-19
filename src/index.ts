import Fastify from 'fastify'
import { TemporalWorkerLifecycleHandler } from './infra/temporal/workers/TemporalWorkerLifecycleHandler'
import { TemporalWorkerBundler } from './infra/temporal/workers/utils'
import { CSLogger } from './logger/Logger'
import { RouteController } from './server/controllers/RouteController'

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

/** Run the server! */
;(async (): Promise<void> => {
  const Logger = new CSLogger()

  try {
    /** Build Temporal Bundle */
    Logger.info('Started building Temporal bundle')
    const temporalUtils = new TemporalWorkerBundler()
    const temporalWorkerHandler = new TemporalWorkerLifecycleHandler()

    await temporalUtils.bundle()

    Logger.info('Finished building Temporal bundle')

    server.get('/health', async (request, reply) => {
      return { hello: 'world' }
    })

    // load ENV variables for development environment
    if (process.env.NODE_ENV !== 'production') {
      const dotenv = await import('dotenv')
      dotenv.config()

      // run some dummies
      // await dummyDriver('62a161e1-7466-487d-8029-5a3320fd753a')
    }

    const routeController = new RouteController()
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
