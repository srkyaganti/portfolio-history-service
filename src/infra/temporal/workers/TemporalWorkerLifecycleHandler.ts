import { Worker, type NativeConnection } from '@temporalio/worker'
import { inject, singleton } from 'tsyringe'
import * as activities from '../../../activities'
import TemporalConnectionTypes from '../../../enums/TemporalConnectionTypes'
import { WorkflowTaskQueue } from '../../../enums/Workflow'
import Logger from '../../../logger/Logger'
import TemporalConnectionManager from '../connection'

@singleton()
class TemporalWorkerLifecycleHandler {
  private readonly workers: Worker[]
  public constructor (
    @inject('Logger') private readonly logger: Logger,
    @inject('ITemporalConnectionManager') private readonly temporalConnectionManager: TemporalConnectionManager
  ) {
    this.workers = []
  }

  public async initWorkers (): Promise<void> {
    const connection = await this.temporalConnectionManager.getConnection(TemporalConnectionTypes.NATIVE) as NativeConnection

    // Step 1: Register Workflows and Activities with the Worker and connect to
    // the Temporal server.
    const worker = await Worker.create({
      connection,
      workflowBundle: {
        codePath: require.resolve('./workflow-bundle.js')
      },
      activities,
      namespace: WorkflowTaskQueue.PORTFOLIO_HISTORY,
      taskQueue: WorkflowTaskQueue.PORTFOLIO_HISTORY
    })

    this.workers.push(worker)

    // Worker connects to localhost by default and uses console.error for logging.
    // Customize the Worker by passing more options to create():
    // https://typescript.temporal.io/api/classes/worker.Worker
    // If you need to configure server connection parameters, see docs:
    // https://docs.temporal.io/typescript/security#encryption-in-transit-with-mtls

    // Step 2: Start accepting tasks on the `default` queue
    this.logger.info('Starting workers')
    await Promise.all(this.workers.map(async (worker) => { await worker.run() }))
    this.logger.info('Workers started successfully')
  }

  public async shutdownWorkers (): Promise<void> {
    this.logger.info('Shutting down workers')
    this.workers.forEach((worker) => { worker.shutdown() })
    this.logger.info('Workers shutdown successfully')
  }
}

export default TemporalWorkerLifecycleHandler
