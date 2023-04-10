import { inject, injectable } from 'tsyringe'
import { IMultiCallService } from '../interfaces/IMultiCallService'
@injectable()
class GetTokenBalancesActivity {
  constructor (@inject('IMultiCallService') private readonly multiCallService: IMultiCallService) {
  }
}

export { GetTokenBalancesActivity }
