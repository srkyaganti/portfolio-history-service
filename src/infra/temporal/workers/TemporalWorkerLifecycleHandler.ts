import { type NativeConnection, type Worker } from '@temporalio/worker'
import { inject, injectable, singleton } from 'tsyringe'
import TemporalConnectionTypes from '../../../enums/TemporalConnectionTypes'
import { WorkflowTaskQueue } from '../../../enums/Workflow'
import { type ITemporalWorkers } from '../../../interfaces/ITemporalWorkers'
import TemporalConnectionManager from '../connection'

@singleton()
@injectable()
class TemporalWorkerLifecycleHandler implements ITemporalWorkers {
  private readonly workers: Worker[]
  public constructor (
    // @inject('Logger') private readonly logger: Logger,
    @inject('ITemporalConnectionManager') private readonly temporalConnectionManager: TemporalConnectionManager
  ) {
    this.workers = []
  }

  public async initWorkers (): Promise<void> {
    const connection = await this.temporalConnectionManager.getConnection(TemporalConnectionTypes.NATIVE) as NativeConnection

    // Step 1: Register Workflows and Activities with the Worker and connect to
    // the Temporal server.

    const workersList = [{
      connection,
      workflowBundle: {
        codePath: require.resolve('./workflow-bundle.js')
      },
      activities: [],
      namespace: WorkflowTaskQueue.DEFAULT,
      taskQueue: WorkflowTaskQueue.PORTFOLIO_HISTORY
    },
    {
      connection,
      workflowBundle: {
        codePath: require.resolve('./workflow-bundle.js')
      },
      activities: [],
      namespace: WorkflowTaskQueue.DEFAULT,
      taskQueue: WorkflowTaskQueue.DEFAULT
    }]
    workersList.forEach((worker) => {
      // TODO
      // (async () => {
      //   const createdWorker = await Worker.create(worker)
      //   this.workers.push(createdWorker)
      // })()
    })
    // await Worker.create({
    //   connection,
    //   workflowBundle: {
    //     codePath: require.resolve('./workflow-bundle.js')
    //   },
    //   activities,
    //   namespace: WorkflowTaskQueue.PORTFOLIO_HISTORY,
    //   taskQueue: WorkflowTaskQueue.PORTFOLIO_HISTORY
    // })

    // Worker connects to localhost by default and uses console.error for logging.
    // Customize the Worker by passing more options to create():
    // https://typescript.temporal.io/api/classes/worker.Worker
    // If you need to configure server connection parameters, see docs:
    // https://docs.temporal.io/typescript/security#encryption-in-transit-with-mtls

    // Step 2: Start accepting tasks on the `default` queue
    console.info('Starting workers')
    await Promise.all(workersList.map(async (worker) => {
      await worker.run()
    }))
    console.info('Workers started successfully')
  }

  public async shutdownWorkers (): Promise<void> {
    console.info('Shutting down workers')
    this.workers.forEach((worker) => { worker.shutdown() })
    console.info('Workers shutdown successfully')
  }
}

export default TemporalWorkerLifecycleHandler
