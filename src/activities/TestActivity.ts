import { type IJobService } from '../services/Job/IJobService'
import { type IActivity } from './interfaces/IActivity'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'

interface ITestActivity
  extends IActivity<{ jobId: string }, { jobId: string }> {}

class TestActivity implements ITestActivity {
  private readonly jobService: IJobService
  // constructor(jobService: IJobService) {
  //   this.jobService = jobService
  // }

  public async run(
    input: IActivityRequest<{ jobId: string }>
  ): Promise<IActivityResponse<{ jobId: string }>> {
    const { jobId } = input.data
    // const job = await this.jobService.getJobById(jobId)
    // console.log({ job })
    console.log('Hello world from TestActivity:: ', jobId)
    return { success: false, output: { jobId: input.data.jobId } }
  }
}

export { type ITestActivity, TestActivity }
