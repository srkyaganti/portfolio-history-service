import { injectable } from 'tsyringe'
import { type INetworkTokenPricingService } from '../interfaces/INetworkTokenPricingService'

@injectable()
class GetTokenPricingActivity {
  constructor(
    private readonly tokenPricingService: INetworkTokenPricingService
  ) {}

  async execute(token: string): Promise<number> {
    /**
     * 1. query by JobId
     * 2. call pricing service
     * 3. save to db
     */

    console.log('hello from GetTokenPricingActivity')
    return 42
  }
}

export { GetTokenPricingActivity }
