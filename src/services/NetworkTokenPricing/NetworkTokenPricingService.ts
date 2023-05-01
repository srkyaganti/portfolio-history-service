import { CurrencyEnum } from '../../enums/Currency'
import { type ILogger } from '../../logger/ILogger'
import { CSLogger } from '../../logger/Logger'
import DateUtils from '../../utils/dateUtils'
import { type INetworkTokenPricingRepository } from './INetworkTokenPricingRepository'
import { type INetworkTokenPricingService } from './INetworkTokenPricingService'
import { NetworkTokenPricingRepository } from './NetworkTokenPricingRepository'
import type TokenPriceDTO from './TokenPriceDTO'

class NetworkTokenPricingService implements INetworkTokenPricingService {
  private readonly networkTokenPricingRepository: INetworkTokenPricingRepository
  private readonly logger: ILogger

  private readonly dateUtils: DateUtils
  constructor() {
    this.networkTokenPricingRepository = new NetworkTokenPricingRepository()
    this.logger = new CSLogger()
    this.dateUtils = new DateUtils()
  }

  async getTokenPriceAtNearestTimestamp(
    networkId: string,
    tokenAddress: string,
    timestamp: number,
    currency = CurrencyEnum.USD
  ): Promise<TokenPriceDTO | null> {
    const nearestNextStartOfDayTimestamp =
      this.dateUtils.getNearestNextStartOfDay(timestamp)
    this.logger.info(
      `Fetching ${currency} token price for networkId:${networkId} tokenAddress:${tokenAddress} at ${timestamp} (nearest 5 min timestamp: ${nearestNextStartOfDayTimestamp})`
    )
    const tokenPriceData =
      await this.networkTokenPricingRepository.getPricingByNetworkIdTokenAddressTimestamp(
        networkId,
        tokenAddress,
        nearestNextStartOfDayTimestamp,
        currency
      )
    if (tokenPriceData === null) {
      this.logger.info(
        `Could not find ${currency} token price for networkId:${networkId} tokenAddress:${tokenAddress} at ${timestamp} (nearest 5 min timestamp: ${nearestNextStartOfDayTimestamp})`
      )
    }

    return tokenPriceData
  }
}

export { NetworkTokenPricingService }
