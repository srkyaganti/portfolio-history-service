import 'reflect-metadata'

import Fastify from 'fastify'
import { container } from 'tsyringe'
import { HttpClient } from './clients/HttpClient'
import Web3Client from './clients/Web3Client'
import Config from './config'
import PrismaFactory from './infra/database/Prisma'
import { JobRepository } from './repositories/JobRepository'
import { NetworkTokenPricingRepository } from './repositories/NetworkTokenPricingRepository'
import { NetworkTokenRepository } from './repositories/NetworkTokensRepository'
import JobController from './server/controllers/JobController'
import { RouteController } from './server/controllers/RouteController'
import WorkflowController from './server/controllers/WorkflowController'
import JobService from './services/Job/JobService'
import { MultiCallService } from './services/MultiCall/MultiCallService'
import { NetworkTokenService } from './services/NetworkToken/NetworkTokenService'
import { GetBalanceWorkflow } from './temporal/workflows/GetBalanceWorkflow'

const server = Fastify({
  logger: true
})

/**
 *  Container with injected dependencies
 */

/** Clients */
container.register('Config', { useClass: Config })
container.register('CSPrismaClient', { useClass: PrismaFactory })
container.register('IHttpClient', { useClass: HttpClient })
container.register('IWeb3JS', { useClass: Web3Client })

/** Services */
container.register('INetworkTokenService', { useClass: NetworkTokenService })
container.register('IJobService', { useClass: JobService })
container.register('IMultiCallService', { useClass: MultiCallService })

/** Workflows */
container.register('IGetBalanceWorkflow', { useClass: GetBalanceWorkflow })

/** Repositories */
container.register('IJobRepository', { useClass: JobRepository })
container.register('INetworkTokenPricingRepository', { useClass: NetworkTokenPricingRepository })
container.register('INetworkTokenRepository', { useClass: NetworkTokenRepository })

/** Controllers */
container.register('IJobController', { useClass: JobController })
container.register('IRouteController', { useClass: RouteController })
container.register('IWorkflowController', { useClass: WorkflowController })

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
