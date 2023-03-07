import {NativeConnection, Worker} from '@temporalio/worker';
import * as activities from '../../../modules/activities/activities';
import logger from '../../../logger';
import TemporalConnectionManager from "../connection";
import TemporalConnectionTypes from "../../../enums/TemporalConnectionTypes";

export const shutdownWorkers = async (): Promise<void> => {
  logger.info('Shutting down workers');
  await Promise.all(workers.map((worker) => worker.shutdown()));
  logger.info('Workers shutdown successfully');
};

export const initWorkers = async (): Promise<void> => {
  const connection = await TemporalConnectionManager.getInstance().getConnection(TemporalConnectionTypes.NATIVE) as NativeConnection

  // Step 1: Register Workflows and Activities with the Worker and connect to
  // the Temporal server.
  const worker = await Worker.create({
    connection,
    workflowBundle: {
      codePath: require.resolve('./workflow-bundle.js'),
    },
    activities: activities,
    namespace: 'default',
    taskQueue: 'default'
  })

  workers.push(worker)

  // Worker connects to localhost by default and uses console.error for logging.
  // Customize the Worker by passing more options to create():
  // https://typescript.temporal.io/api/classes/worker.Worker
  // If you need to configure server connection parameters, see docs:
  // https://docs.temporal.io/typescript/security#encryption-in-transit-with-mtls

  // Step 2: Start accepting tasks on the `default` queue
  logger.info('Starting workers');
  workers.map((worker) => worker.run());
  logger.info('Workers started successfully');
};
