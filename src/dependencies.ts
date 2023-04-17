import { container, type DependencyContainer } from 'tsyringe'
import { ActivitiesFactory } from './activities/ActivitiesFactory'
import { GetTokenBalancesActivity } from './activities/GetTokenBalancesActivity'
import { GetTokenPricingActivity } from './activities/GetTokenPricingActivity'
import { PrepareReportInputDataActivity } from './activities/PrepareReportInputDataActivity'
import { InterActivityFileFactory } from './activities/utils/InterActivityFileFactory'
import { AWSClient } from './clients/AWSClient'
import { HttpClient } from './clients/HttpClient'
import Web3Client from './clients/Web3Client'
import Config from './config'
import PrismaFactory from './infra/database/Prisma'
import TemporalConnectionManager from './infra/temporal/connection'
import TemporalWorkerLifecycleHandler from './infra/temporal/workers/TemporalWorkerLifecycleHandler'
import { TemporalWorkerBundler } from './infra/temporal/workers/utils'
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
import { NetworkTokenPricingSnapshotRepository } from './services/NetworkTokenPricingSnapshot/NetworkTokenPricingSnapshotRepository'
import { NetworkTokenPricingSnapshotService } from './services/NetworkTokenPricingSnapshot/NetworkTokenPricingSnapshotService'
import { MultiCallService } from './services/Web3Service/MultiCallService'
import { BigNumberUtils } from './utils/bigNumber'
import DateUtils from './utils/DateUtils'
import Workflows from './workflows'
import { GenerateReportWorkflow } from './workflows/GenerateReportWorkflow'
import { GetBalanceWorkflow } from './workflows_/GetBalanceWorkflow'

function injectDependencies(): DependencyContainer {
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
  container.register('INetworkTokenPricingSnapshotService', {
    useClass: NetworkTokenPricingSnapshotService
  })

  /** Temporal Workflows */
  container.register('IWorkflow<IGenerateReportWorkflow>', {
    useClass: GenerateReportWorkflow
  })

  /** Temporal Activities */
  container.register('IPrepareReportInputDataActivity', {
    useClass: PrepareReportInputDataActivity
  })
  container.register('IGetTokenBalancesActivity', {
    useClass: GetTokenBalancesActivity
  })

  container.register('IGetTokenPricingActivity', {
    useClass: GetTokenPricingActivity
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
  container.register('INetworkTokenPricingSnapshotRepository', {
    useClass: NetworkTokenPricingSnapshotRepository
  })

  /** Controllers */
  container.register('IJobController', { useClass: JobController })
  container.register('IRouteController', { useClass: RouteController })
  container.register('IWorkflowController', { useClass: WorkflowController })

  /** Utils */
  container.register('IBigNumberUtils', { useClass: BigNumberUtils })
  container.register('IDateUtils', { useClass: DateUtils })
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
  container.register('IInterActivityFileFactory', {
    useClass: InterActivityFileFactory
  })

  /** Temporal activities factory */
  container.register('ActivitiesFactory', {
    useClass: ActivitiesFactory
  })

  /** Dummy Workflows */
  container.register('IWorkflow<IGetBalanceWorkflow>', {
    useClass: GetBalanceWorkflow
  })
  return container
}

export default injectDependencies
