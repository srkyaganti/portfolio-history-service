import { type CurrencyEnum } from '../../enums/Currency'
import { type JobIntervalEnum } from '../../enums/Jobs'
import { type BlockDTO } from '../../services/BlockchainBlocks/BlockDTO'
import { type IAccount } from '../../services/Job/IAccount'
import { type INetworkToken } from '../../services/NetworkToken/INetworkTokenRepository'
export interface IPrepareReportInputDataActivityResponse {
  accounts: IAccount[]
  blocks: BlockDTO[]
  currencies: CurrencyEnum[]
  endDate: number
  interval: JobIntervalEnum
  jobId: string
  startDate: number
  tokens: Record<string, INetworkToken[]>
  dateList: number[]
}

class PrepareReportInputDataActivityResponseDTO {
  private readonly accounts: IAccount[]
  private readonly blocks: BlockDTO[]
  private readonly currencies: CurrencyEnum[]
  private readonly endDate: number
  private readonly interval: JobIntervalEnum
  private readonly jobId: string
  private readonly startDate: number
  private readonly tokens: Record<string, INetworkToken[]>
  private readonly dateList: number[]

  constructor(input: IPrepareReportInputDataActivityResponse) {
    this.accounts = input.accounts
    this.blocks = input.blocks
    this.currencies = input.currencies
    this.dateList = input.dateList
    this.endDate = input.endDate
    this.interval = input.interval
    this.jobId = input.jobId
    this.startDate = input.startDate
    this.tokens = input.tokens
  }
}

export { PrepareReportInputDataActivityResponseDTO }
