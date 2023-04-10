import { injectable } from 'tsyringe'
import { type INetworkTokenPricingService } from '../interfaces/INetworkTokenPricingService'

@injectable()
class GetTokenPricingActivity {
  constructor (private readonly tokenPricingService: INetworkTokenPricingService) {}

  async execute (token: string): Promise<number> {
    console.log('hello from GetTokenPricingActivity')
    return 42
  }
}

export {
  GetTokenPricingActivity
}
