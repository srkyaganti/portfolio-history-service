import { type CurrencyEnum } from '../enums/Currency'
import { type JobIntervalEnum } from '../enums/Jobs'
import { type IAccount } from './IAccount'
import { type IRequestToken } from './INetworkTokenRepository'

interface IConfig {
  startDate: number
  endDate: number
  accounts: IAccount[]
  interval: JobIntervalEnum
  currencies: CurrencyEnum[]
  tokens: IRequestToken[]
  // excludes: Array<{ address: string, networkId: string }>
}
export { type IConfig }
