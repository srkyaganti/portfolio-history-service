import {inject, injectable} from "tsyringe";
import {IPrepareReportInputDataActivity} from "./interfaces/IPrepareReportInputDataActivity";

@injectable()
class ActivitiesFactory {
  public readonly activities;
  constructor(@inject('IPrepareReportInputDataActivity') private readonly prepareReportInputDataActivity: IPrepareReportInputDataActivity) {
    this.activities = Object.freeze({
      prepareReportInputDataActivity: prepareReportInputDataActivity.run,
    });
  }
}

export {
  ActivitiesFactory
}
