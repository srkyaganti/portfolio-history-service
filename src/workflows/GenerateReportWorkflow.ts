import { injectable, singleton } from 'tsyringe'

@injectable()
@singleton()
class GenerateReportWorkflow {
  async run (): Promise<void> {
    // const { ResolveBlockNumberActivity, GetTokenBalancesActivity } = proxyActivities<typeof activities>({
    //   startToCloseTimeout: '30 minutes',
    //   retry: {
    //     maximumAttempts: 3,
    //     maximumInterval: '1 minute',
    //     backoffCoefficient: 2,
    //     nonRetryableErrorTypes: ['NotFoundError']
    //   }
    // })
    // const { workflowId, workflowType } = workflowInfo()

    // await ResolveBlockNumberActivity()

    console.log('GenerateReportWorkflow started')

    console.log('GenerateReportWorkflow completed')
  }
}

export {
  GenerateReportWorkflow
}
