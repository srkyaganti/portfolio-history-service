import 'reflect-metadata'

import Fastify from 'fastify'
import { container } from 'tsyringe'
import { AWSClient } from './clients/AWSClient'
import { HttpClient } from './clients/HttpClient'
import Web3Client from './clients/Web3Client'
import Config from './config'
import PrismaFactory from './infra/database/Prisma'
import TemporalConnectionManager from './infra/temporal/connection'
import { BalanceSnapshotRepository } from './repositories/BalanceSnapshotRepository'
import { BlockchainBlocksRepository } from './repositories/BlockchainBlocksRepository'
import { FileRepository } from './repositories/FileRepository'
import { JobRepository } from './repositories/JobRepository'
import { NetworkTokenPricingRepository } from './repositories/NetworkTokenPricingRepository'
import { NetworkTokenRepository } from './repositories/NetworkTokensRepository'
import JobController from './server/controllers/JobController'
import { RouteController } from './server/controllers/RouteController'
import WorkflowController from './server/controllers/WorkflowController'
import { BalanceSnapshotService } from './services/BalanceSnapshot/BalanceSnapshotService'
import BlockDaterService from './services/BlockchainBlocks/BlockDaterService'
import { FileService } from './services/File/FileService'
import JobService from './services/Job/JobService'
import { NetworkTokenService } from './services/NetworkToken/NetworkTokenService'
import { NetworkTokenPricingService } from './services/TokenPricing/NetworkTokenPricingService'
import { MultiCallService } from './services/Web3Service/MultiCallService'
import { BigNumberUtils } from './utils/bigNumber'
import { GetBalanceWorkflow } from './workflows/GetBalanceWorkflow'
import type CSPrismaClient from './infra/database/Prisma'
import { type IServiceConfig } from './config/IServiceConfig'

const server = Fastify({
  logger: true
})

/**
 *  Container with injected dependencies
 */

/** Clients */
container.register('CSPrismaClient', { useClass: PrismaFactory })
container.register('IHttpClient', { useClass: HttpClient })
container.register('IServiceConfig', { useClass: Config })
container.register('IWeb3JS', { useClass: Web3Client })
container.register('IAWSClient', { useClass: AWSClient })

/** Services */
container.register('IBalanceSnapshotService', { useClass: BalanceSnapshotService })
container.register('IBlockDaterService', { useClass: BlockDaterService })
container.register('IFileService', { useClass: FileService })
container.register('IJobService', { useClass: JobService })
container.register('IMultiCallService', { useClass: MultiCallService })
container.register('INetworkTokenPricingService', { useClass: NetworkTokenPricingService })
container.register('INetworkTokenService', { useClass: NetworkTokenService })

/** Workflows */
container.register('IGetBalanceWorkflow', { useClass: GetBalanceWorkflow })

/** Repositories */
container.register('IBalanceSnapshotRepository', { useClass: BalanceSnapshotRepository })
container.register('IBlockchainBlocksRepository', { useClass: BlockchainBlocksRepository })
container.register('IFileRepository', { useClass: FileRepository })
container.register('IJobRepository', { useClass: JobRepository })
container.register('INetworkTokenPricingRepository', { useClass: NetworkTokenPricingRepository })
container.register('INetworkTokenRepository', { useClass: NetworkTokenRepository })

/** Controllers */
container.register('IJobController', { useClass: JobController })
container.register('IRouteController', { useClass: RouteController })
container.register('IWorkflowController', { useClass: WorkflowController })

/** Utils */
container.register('IBigNumberUtils', { useClass: BigNumberUtils })

/** Temporal Utils */
container.register('ITemporalConnectionManager', { useClass: TemporalConnectionManager })
// container.register('ITemporalActivites', { useClass: Activities })
// container.register('ITemporalConnection', { useClass: TemporalConnection })
// container.register('ITemporalWorkers', { useClass: Workers })
// container.register('ITemporalUtils', { useClass: TemporalUtils })

/**
 * Run the server!
*/
;(async (): Promise<void> => {
  try {
    // test prisma
    const orm: CSPrismaClient = container.resolve('CSPrismaClient')
    await orm.instance.$connect()
    const dbResponse = await orm.instance.$executeRaw`SELECT 1`
    console.log(`Connected to database: ${dbResponse}`)

    const config: IServiceConfig = container.resolve('IServiceConfig')

    /** Build Temporal Bundle */
    // await TemporalWorkerBundler.bundle()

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

    await server.listen({ port: config.port, host: '0.0.0.0' })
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
