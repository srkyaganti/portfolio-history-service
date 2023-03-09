import 'reflect-metadata'

import Fastify from 'fastify'
import { container } from 'tsyringe'
import PrismaFactory from './infra/database/Prisma'
import { JobRepository } from './repositories/JobRepository'
import JobController from './server/controllers/JobController'
import { RouteController } from './server/controllers/RouteController'
import JobService from './services/JobService/JobService'

const server = Fastify({
  logger: true
})

container.register('CSPrismaClient', { useClass: PrismaFactory })
container.register('IJobRepository', { useClass: JobRepository })
container.register('IJobService', { useClass: JobService })
container.register('IJobController', { useClass: JobController })
container.register('IRouteController', { useClass: RouteController })

/**
 * Run the server!
*/
;(async (): Promise<void> => {
  try {
    server.get('/health', async (request, reply) => {
      return { hello: 'world' }
    })

    // load ENV variables for development environment
    if (process.env.NODE_ENV !== 'production') {
      const dotenv = await import('dotenv')
      dotenv.config()
    }

    // await server.register(jobRoutes, { prefix: '/api/v1/jobs' })

    const routeController = container.resolve<RouteController>('IRouteController')
    await routeController.setupRoutes(server)

    await server.listen({ port: 3000 })
  } catch (err) {
    server.log.error(err)
    process.exit(1)
  }
})().catch(err => { console.log({ err }) })

declare module 'fastify' {
  interface FastifyReply {
    timestamp: string
  }
}
