import { GetTokenBalancesActivity } from './GetTokenBalancesActivity'
import { GetTokenPricingActivity } from './GetTokenPricingActivity'
import { type IGetTokenBalancesActivity } from './interfaces/IGetTokenBalancesActivity'
import { type IGetTokenPricingActivity } from './interfaces/IGetTokenPricingActivity'
import { type IPrepareReportInputDataActivity } from './interfaces/IPrepareReportInputDataActivity'
import { type ISaveReportDataActivity } from './interfaces/ISaveReportDataActivity'
import { PrepareReportInputDataActivity } from './PrepareReportInputDataActivity'
import { SaveReportDataActivity } from './SaveReportDataActivity'
import { TestActivity, type ITestActivity } from './TestActivity'

class ActivitiesFactory {
  public readonly activities
  private readonly prepareReportInputDataActivity: IPrepareReportInputDataActivity
  private readonly getTokenBalancesActivity: IGetTokenBalancesActivity
  private readonly getTokenPricingActivity: IGetTokenPricingActivity
  private readonly saveReportDataActivity: ISaveReportDataActivity
  private readonly testActivity: ITestActivity
  constructor() {
    this.prepareReportInputDataActivity = new PrepareReportInputDataActivity()
    this.getTokenBalancesActivity = new GetTokenBalancesActivity()
    this.getTokenPricingActivity = new GetTokenPricingActivity()
    this.saveReportDataActivity = new SaveReportDataActivity()
    this.testActivity = new TestActivity()

    this.activities = Object.freeze({
      prepareReportInputDataActivity: this.prepareReportInputDataActivity.run,
      getTokenBalancesActivity: this.getTokenBalancesActivity.run,
      getTokenPricingActivity: this.getTokenPricingActivity.run,
      saveReportDataActivity: this.saveReportDataActivity.run,
      testActivity: this.testActivity.run
    })
  }
}

export { ActivitiesFactory }
