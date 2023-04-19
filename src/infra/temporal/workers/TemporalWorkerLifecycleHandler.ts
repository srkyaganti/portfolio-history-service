import {
  Worker,
  type NativeConnection,
  type WorkerOptions
} from '@temporalio/worker'
import { ActivitiesFactory } from '../../../activities/ActivitiesFactory'
import TemporalConnectionTypes from '../../../enums/TemporalConnectionTypes'
import { WorkflowTaskQueue } from '../../../enums/Workflow'
import { type ITemporalWorkers } from '../../../interfaces/ITemporalWorkers'
import TemporalConnectionManager from '../connection'

import dotenv from 'dotenv'
dotenv.config()
class TemporalWorkerLifecycleHandler implements ITemporalWorkers {
  private readonly workers: Worker[]
  private readonly temporalConnectionManager: TemporalConnectionManager
  private readonly activitiesFactory: ActivitiesFactory

  constructor() {
    this.temporalConnectionManager = new TemporalConnectionManager()
    this.activitiesFactory = new ActivitiesFactory()
    this.workers = []
  }

  public async initWorkers(): Promise<void> {
    const connection = (await this.temporalConnectionManager.getConnection(
      TemporalConnectionTypes.NATIVE
    )) as NativeConnection

    // Step 1: Register Workflows and Activities with the Worker and connect to
    // the Temporal server.
    console.log({ activities: this.activitiesFactory.activities })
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

export { TemporalWorkerLifecycleHandler }
