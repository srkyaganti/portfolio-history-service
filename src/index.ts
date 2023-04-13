import 'reflect-metadata'

import Fastify from 'fastify'
import { container } from 'tsyringe'
import { ActivitiesFactory } from './activities/ActivitiesFactory'
import { PrepareReportInputDataActivity } from './activities/PrepareReportInputDataActivity'
import { AWSClient } from './clients/AWSClient'
import { HttpClient } from './clients/HttpClient'
import Web3Client from './clients/Web3Client'
import Config from './config'
import PrismaFactory from './infra/database/Prisma'
import TemporalConnectionManager from './infra/temporal/connection'
import TemporalWorkerLifecycleHandler from './infra/temporal/workers/TemporalWorkerLifecycleHandler'
import { TemporalWorkerBundler } from './infra/temporal/workers/utils'
import { type ITemporalUtils } from './interfaces/ITemporalUtils'
import { type ITemporalWorkers } from './interfaces/ITemporalWorkers'
import { type ILogger } from './logger/ILogger'
import Logger from './logger/Logger'
import JobController from './server/controllers/JobController'
import { RouteController } from './server/controllers/RouteController'
import WorkflowController from './server/controllers/WorkflowController'
import { BalanceSnapshotRepository } from './services/BalanceSnapshot/BalanceSnapshotRepository'
import { BalanceSnapshotService } from './services/BalanceSnapshot/BalanceSnapshotService'
import { BlockchainBlocksRepository } from './services/BlockchainBlocks/BlockchainBlocksRepository'
import BlockDaterService from './services/BlockchainBlocks/BlockDaterService'
import { FileRepository } from './services/File/FileRepository'
import { FileService } from './services/File/FileService'
import { JobRepository } from './services/Job/JobRepository'
import JobService from './services/Job/JobService'
import { NetworkTokenService } from './services/NetworkToken/NetworkTokenService'
import { NetworkTokenRepository } from './services/NetworkToken/NetworkTokensRepository'
import { NetworkTokenPricingRepository } from './services/NetworkTokenPricing/NetworkTokenPricingRepository'
import { NetworkTokenPricingService } from './services/NetworkTokenPricing/NetworkTokenPricingService'
import { MultiCallService } from './services/Web3Service/MultiCallService'
import { BigNumberUtils } from './utils/bigNumber'
import Workflows from './workflows'
import { GenerateReportWorkflow } from './workflows/GenerateReportWorkflow'
import { GetBalanceWorkflow } from './workflows_/GetBalanceWorkflow'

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
container.register('IBalanceSnapshotService', {
  useClass: BalanceSnapshotService
})
container.register('IBlockDaterService', { useClass: BlockDaterService })
container.register('IFileService', { useClass: FileService })
container.register('IJobService', { useClass: JobService })
container.register('IMultiCallService', { useClass: MultiCallService })
container.register('INetworkTokenPricingService', {
  useClass: NetworkTokenPricingService
})
container.register('INetworkTokenService', { useClass: NetworkTokenService })

/** Temporal Workflows */
container.register('IGenerateReportWorkflow', {
  useClass: GenerateReportWorkflow
})

/** Temporal Activities */
container.register('IPrepareReportInputDataActivity', {
  useClass: PrepareReportInputDataActivity
})

/** Repositories */
container.register('IBalanceSnapshotRepository', {
  useClass: BalanceSnapshotRepository
})
container.register('IBlockchainBlocksRepository', {
  useClass: BlockchainBlocksRepository
})
container.register('IFileRepository', { useClass: FileRepository })
container.register('IJobRepository', { useClass: JobRepository })
container.register('INetworkTokenPricingRepository', {
  useClass: NetworkTokenPricingRepository
})
container.register('INetworkTokenRepository', {
  useClass: NetworkTokenRepository
})

/** Controllers */
container.register('IJobController', { useClass: JobController })
container.register('IRouteController', { useClass: RouteController })
container.register('IWorkflowController', { useClass: WorkflowController })

/** Utils */
container.register('IBigNumberUtils', { useClass: BigNumberUtils })
container.register('ILogger', { useClass: Logger })

/** Temporal Utils */
container.register('ITemporalConnectionManager', {
  useClass: TemporalConnectionManager
})
container.register('ITemporalWorkflow', { useClass: Workflows })
container.register('ITemporalWorkers', {
  useClass: TemporalWorkerLifecycleHandler
})
container.register('ITemporalUtils', { useClass: TemporalWorkerBundler })

/** Temporal activities factory */
container.register('ActivitiesFactory', {
  useClass: ActivitiesFactory
})

/** Dummy Workflows */
container.register('IWorkflow<IGetBalanceWorkflow>', {
  useClass: GetBalanceWorkflow
})

/**
 * Run the server!
 */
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

    await temporalWorkerHandler.initWorkers()
  } catch (err) {
    server.log.error(err)
    process.exit(1)
  }
})().catch((err) => {
  console.log({ err })
})

declare module 'fastify' {
  interface FastifyReply {
    timestamp: string
  }
}
