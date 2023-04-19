import { TestActivity } from '../activities/TestActivity'
import { type IWorkflow } from './IWorkflow'

class TestWorkflow implements IWorkflow<string[]> {
  constructor(something?: any) {
    console.log('Hello world from TestWorkflow')
    console.log({ something })
  }

  public async execute(args: string[]): Promise<void> {
    console.log({ args })

    const testActivity = new TestActivity()
    const testActivityResponse = await testActivity.run({
      data: { jobId: args[0] }
    })

    console.log({ testActivityResponse })

    await Promise.resolve(200)
  }
}

const TestWorkflowFunction = async (args: any[]): Promise<void> => {
  const testWorkflow = new TestWorkflow(args)
  await testWorkflow.execute(args)
  console.log({ args, testWorkflow })
  console.log('Hello world from TestWorkflowFunction')
}

export { TestWorkflow, TestWorkflowFunction }
