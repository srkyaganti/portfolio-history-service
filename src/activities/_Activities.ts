import { singleton } from 'tsyringe'
import { type ITemporalActivities } from '../interfaces/ITemporalActivities'

@singleton()
class Activities implements ITemporalActivities {
  public getActivities (): object {
    return {

    }
  }
}

export default Activities
