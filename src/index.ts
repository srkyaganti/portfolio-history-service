import Fastify from 'fastify'
import Config from './config'
import { TemporalWorkerLifecycleHandler } from './infra/temporal/workers/TemporalWorkerLifecycleHandler'
import { TemporalWorkerBundler } from './infra/temporal/workers/utils'
import { type IServiceConfig } from './interfaces/IServiceConfig'
import { CSLogger } from './logger/Logger'
import { RouteController } from './server/controllers/RouteController'

const Logger = new CSLogger()

const server = Fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
        colorizeObjects: true,
        singleLine: true
      }
    }
  }
})

/** Run the server! */
;(async (): Promise<void> => {
  try {
    // test prisma
    const config: IServiceConfig = new Config()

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
    if (['production', 'staging'].includes(process.env.NODE_ENV || '')) {
      const dotenv = await import('dotenv')
      dotenv.config()
    }

    const routeController = new RouteController()
    await routeController.setupRoutes(server)

    await server.listen({ port: config.port, host: '0.0.0.0' })
    await temporalWorkerHandler.initWorkers()
  } catch (err) {
    server.log.error(err)
    process.exit(1)
  }
})().catch((srcErr) => {
  Logger.error({ srcErr })
})

declare module 'fastify' {
  interface FastifyReply {
    timestamp: string
  }
}
