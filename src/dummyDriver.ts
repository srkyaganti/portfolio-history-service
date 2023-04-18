import { container } from 'tsyringe'
import { type IGetTokenBalancesActivity } from './activities/interfaces/IGetTokenBalancesActivity'
import { type IGetTokenPricingActivity } from './activities/interfaces/IGetTokenPricingActivity'
import { type IPrepareReportInputDataActivity } from './activities/interfaces/IPrepareReportInputDataActivity'
import { type ISaveReportDataActivity } from './activities/interfaces/ISaveReportDataActivity'

async function dummyDriver(jobId?: string): Promise<void> {
  if (jobId === undefined) return

  const aPrepareReportInputDataActivity =
    container.resolve<IPrepareReportInputDataActivity>(
      'IPrepareReportInputDataActivity'
    )

  const aGetTokenBalancesActivity =
    container.resolve<IGetTokenBalancesActivity>('IGetTokenBalancesActivity')

  const aGetTokenPricingActivity = container.resolve<IGetTokenPricingActivity>(
    'IGetTokenPricingActivity'
  )

  const aSaveReportDataActivity = container.resolve<ISaveReportDataActivity>(
    'ISaveReportDataActivity'
  )

  const resActivity1 = await aPrepareReportInputDataActivity.run({
    data: {
      jobId,
      workflowId: 'test-job'
    }
  })
  console.log({ resActivity1 })

  if (resActivity1.output?.fileId == null) {
    throw new Error('fileId is null')
  }

  const resActivity2 = await aGetTokenBalancesActivity.run({
    data: {
      fileId: resActivity1.output.fileId,
      fileType: resActivity1.output.fileType,
      workflowId: resActivity1.output.workflowId
    }
  })

  console.log({ resActivity2 })
  if (resActivity2.output?.jobId == null) {
    throw new Error('jobId is null')
  }

  const resActivity3 = await aGetTokenPricingActivity.run({
    data: {
      jobId: resActivity2.output.jobId,
      fileId: resActivity1.output.fileId,
      fileType: resActivity1.output.fileType,
      workflowId: resActivity2.output.workflowId
    }
  })

  console.log({ resActivity3 })

  if (resActivity3.output === undefined || resActivity3.output.jobId === null) {
    throw new Error('jobId is null')
  }

  const resActivity4 = await aSaveReportDataActivity.run({
    data: {
      fileId: resActivity3.output.fileId,
      fileType: resActivity3.output.fileType,
      jobId: resActivity3.output.jobId,
      workflowId: resActivity3.output.workflowId
    }
  })

  console.log({ resActivity4 })
}

export { dummyDriver }
