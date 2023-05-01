import { CleanupActivity } from './CleanupActivity'
import { GetTokenBalancesActivity } from './GetTokenBalancesActivity'
import { GetTokenPricingActivity } from './GetTokenPricingActivity'
import { type ICleanupActivity } from './interfaces/ICleanupActivity'
import { type IGetTokenBalancesActivity } from './interfaces/IGetTokenBalancesActivity'
import { type IGetTokenPricingActivity } from './interfaces/IGetTokenPricingActivity'
import { type IPrepareReportInputDataActivity } from './interfaces/IPrepareReportInputDataActivity'
import { type ISaveReportDataActivity } from './interfaces/ISaveReportDataActivity'
import { PrepareReportInputDataActivity } from './PrepareReportInputDataActivity'
import { SaveReportDataActivity } from './SaveReportDataActivity'

class ActivitiesFactory {
  public readonly activities
  private readonly prepareReportInputDataActivity: IPrepareReportInputDataActivity
  private readonly getTokenBalancesActivity: IGetTokenBalancesActivity
  private readonly getTokenPricingActivity: IGetTokenPricingActivity
  private readonly saveReportDataActivity: ISaveReportDataActivity
  private readonly cleanupActivity: ICleanupActivity

  constructor() {
    this.prepareReportInputDataActivity = new PrepareReportInputDataActivity()
    this.getTokenBalancesActivity = new GetTokenBalancesActivity()
    this.getTokenPricingActivity = new GetTokenPricingActivity()
    this.saveReportDataActivity = new SaveReportDataActivity()

    this.cleanupActivity = new CleanupActivity()

    this.activities = Object.freeze({
      prepareReportInputDataActivity:
        this.prepareReportInputDataActivity.run.bind(
          this.prepareReportInputDataActivity
        ),
      getTokenBalancesActivity: this.getTokenBalancesActivity.run.bind(
        this.getTokenBalancesActivity
      ),
      getTokenPricingActivity: this.getTokenPricingActivity.run.bind(
        this.getTokenPricingActivity
      ),
      saveReportDataActivity: this.saveReportDataActivity.run.bind(
        this.saveReportDataActivity
      ),
      cleanupActivity: this.cleanupActivity.run.bind(this.cleanupActivity)
    })
  }
}

export { ActivitiesFactory }
