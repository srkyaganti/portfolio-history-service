import { type NativeConnection, Worker } from '@temporalio/worker'
import TemporalConnectionManager from '../connection'
import TemporalConnectionTypes from '../../../enums/TemporalConnectionTypes'
import { inject, singleton } from 'tsyringe'
import Logger from '../../../logger/Logger'
import Activities from '../../../temporal/activities/Activities'

@singleton()
class TemporalWorkerLifecycleHandler {
  private readonly workers: Worker[]
  public constructor (
    @inject('Logger') private readonly logger: Logger,
    @inject('TemporalConnectionManager') private readonly temporalConnectionManager: TemporalConnectionManager,
    @inject('Activities') private readonly activities: Activities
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
      activities: this.activities.getActivities(),
      namespace: 'default',
      taskQueue: 'default'
    })

    this.workers.push(worker)

    // Worker connects to localhost by default and uses console.error for logging.
    // Customize the Worker by passing more options to create():
    // https://typescript.temporal.io/api/classes/worker.Worker
    // If you need to configure server connection parameters, see docs:
    // https://docs.temporal.io/typescript/security#encryption-in-transit-with-mtls

    // Step 2: Start accepting tasks on the `default` queue
    this.logger.info('Starting workers')
    // eslint-disable-next-line
    await Promise.all(this.workers.map((worker) => worker.run()))
    this.logger.info('Workers started successfully')
  }

  public async shutdownWorkers (): Promise<void> {
    this.logger.info('Shutting down workers')
    this.workers.forEach((worker) => { worker.shutdown() })
    this.logger.info('Workers shutdown successfully')
  }
}

export default TemporalWorkerLifecycleHandler
