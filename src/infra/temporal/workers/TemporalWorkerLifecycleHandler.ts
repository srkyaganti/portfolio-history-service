import {
  Worker,
  type NativeConnection,
  type WorkerOptions
} from '@temporalio/worker'
import { inject, injectable, singleton } from 'tsyringe'
import { ActivitiesFactory } from '../../../activities/ActivitiesFactory'
import TemporalConnectionTypes from '../../../enums/TemporalConnectionTypes'
import { WorkflowTaskQueue } from '../../../enums/Workflow'
import { type ITemporalWorkers } from '../../../interfaces/ITemporalWorkers'
import TemporalConnectionManager from '../connection'

@singleton()
@injectable()
class TemporalWorkerLifecycleHandler implements ITemporalWorkers {
  private readonly workers: Worker[]
  public constructor(
    // @inject('Logger') private readonly logger: Logger,
    @inject('ITemporalConnectionManager')
    private readonly temporalConnectionManager: TemporalConnectionManager,
    @inject('ActivitiesFactory')
    private readonly activitiesFactory: ActivitiesFactory
  ) {
    this.workers = []
  }

  public async initWorkers(): Promise<void> {
    const connection = (await this.temporalConnectionManager.getConnection(
      TemporalConnectionTypes.NATIVE
    )) as NativeConnection

    // Step 1: Register Workflows and Activities with the Worker and connect to
    // the Temporal server.

    const workersList: WorkerOptions[] = [
      {
        connection,
        workflowBundle: {
          codePath: require.resolve('./workflow-bundle.js')
        },
        // workflowsPath: require.resolve('../../../workflows/WorkflowFactory.ts'),
        activities: this.activitiesFactory.activities,
        namespace: WorkflowTaskQueue.DEFAULT,
        taskQueue: WorkflowTaskQueue.PORTFOLIO_HISTORY,
        reuseV8Context: true
      }
      // {
      //   connection,
      //   workflowBundle: {
      //     codePath: require.resolve('./workflow-bundle.js')
      //   },
      //   activities: [],
      //   namespace: WorkflowTaskQueue.DEFAULT,
      //   taskQueue: WorkflowTaskQueue.DEFAULT
      // }
    ]

    // Worker connects to localhost by default and uses console.error for logging.
    // Customize the Worker by passing more options to create():
    // https://typescript.temporal.io/api/classes/worker.Worker
    // If you need to configure server connection parameters, see docs:
    // https://docs.temporal.io/typescript/security#encryption-in-transit-with-mtls

    // Step 2: Start accepting tasks on the `default` queue
    console.info('Starting workers')
    await Promise.all(
      workersList.map(async (worker) => {
        const workerInstance = await Worker.create(worker)
        await workerInstance.run()
      })
    )
    console.info('Workers started successfully')
  }

  public async shutdownWorkers(): Promise<void> {
    console.info('Shutting down workers')
    this.workers.forEach((worker) => {
      worker.shutdown()
    })
    console.info('Workers shutdown successfully')
  }
}

export default TemporalWorkerLifecycleHandler
