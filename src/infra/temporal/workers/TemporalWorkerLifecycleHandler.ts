import {
  type NativeConnection,
  Worker,
  type WorkerOptions
} from '@temporalio/worker'
import { ActivitiesFactory } from '../../../activities/ActivitiesFactory'
import TemporalConnectionTypes from '../../../enums/TemporalConnectionTypes'
import { WorkflowTaskQueue } from '../../../enums/Workflow'
import { type ITemporalWorkers } from '../../../interfaces/ITemporalWorkers'
import TemporalConnectionManager from '../connection'

import dotenv from 'dotenv'
import Config from '../../../config'
import { type IServiceConfig } from '../../../interfaces/IServiceConfig'
import { type ILogger } from '../../../logger/ILogger'
import { CSLogger } from '../../../logger/Logger'

dotenv.config()

class TemporalWorkerLifecycleHandler implements ITemporalWorkers {
  private readonly workers: Worker[]
  private readonly temporalConnectionManager: TemporalConnectionManager
  private readonly activitiesFactory: ActivitiesFactory
  private readonly logger: ILogger
  private readonly config: IServiceConfig

  constructor() {
    this.temporalConnectionManager = new TemporalConnectionManager()
    this.activitiesFactory = new ActivitiesFactory()
    this.config = new Config()
    this.workers = []
    this.logger = new CSLogger()
  }

  public async initWorkers(): Promise<void> {
    const connection = (await this.temporalConnectionManager.getConnection(
      TemporalConnectionTypes.NATIVE
    )) as NativeConnection

    // Step 1: Register Workflows and Activities with the Worker and connect to
    // the Temporal server.
    this.logger.info({ activities: this.activitiesFactory.activities })

    const workerOptions: WorkerOptions = {
      connection,
      workflowBundle: {
        codePath: require.resolve('./workflow-bundle.js')
      },
      activities: this.activitiesFactory.activities,
      namespace: this.config.TEMPORAL_DEFAULT_NAMESPACE,
      taskQueue:
        this.config.TEMPORAL_DEFAULT_TASK_QUEUE ??
        WorkflowTaskQueue.PORTFOLIO_HISTORY,
      reuseV8Context: true,
      maxConcurrentActivityTaskExecutions:
        Number(this.config.TEMPORAL_CONCURRENT_ACTIVITIES) ?? 1
    }

    const workersList: WorkerOptions[] = Array(this.config.TEMPORAL_WORKER_COUNT).fill(workerOptions);

    // Worker connects to localhost by default and uses this.logger.error for logging.
    // Customize the Worker by passing more options to create():
    // https://typescript.temporal.io/api/classes/worker.Worker
    // If you need to configure server connection parameters, see docs:
    // https://docs.temporal.io/typescript/security#encryption-in-transit-with-mtls

    // Step 2: Start accepting tasks on the `default` queue
    this.logger.info('Starting workers')
    await Promise.all(
      workersList.map(async (worker) => {
        const workerInstance = await Worker.create(worker)
        await workerInstance.run()
      })
    )
    this.logger.info('Workers started successfully')
  }

  public async shutdownWorkers(): Promise<void> {
    this.logger.info('Shutting down workers')
    this.workers.forEach((worker) => {
      worker.shutdown()
    })
    this.logger.info('Workers shutdown successfully')
  }
}

export { TemporalWorkerLifecycleHandler }
