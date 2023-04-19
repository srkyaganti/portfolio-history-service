import { type IActivity } from './interfaces/IActivity'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'

interface ITestActivity
  extends IActivity<{ jobId: string }, { jobId: string }> {}

class TestActivity implements ITestActivity {
  public async run(
    input: IActivityRequest<{ jobId: string }>
  ): Promise<IActivityResponse<{ jobId: string }>> {
    console.log('Hello world from TestActivity')
    return { success: false, output: { jobId: input.data.jobId } }
  }
}

export { type ITestActivity, TestActivity }
