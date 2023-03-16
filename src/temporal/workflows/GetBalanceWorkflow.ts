import { container, inject, injectable } from 'tsyringe'
import ErrorCodes from '../../errors/ErrorCodes'
import InternalError from '../../errors/InternalError'
import { IBlockDaterService } from '../../interfaces/IBlockDaterService'
import { type IConfig } from '../../interfaces/IConfig'
import { type IJobService } from '../../interfaces/IJobService'
import { type IMultiCallService } from '../../interfaces/IMultiCallService'
import { INetworkTokenService } from '../../interfaces/INetworkTokenService'
import type BlockDTO from '../../services/BlockchainBlocks/BlockDTO'
import DateUtils from '../../utils/dateUtils'

@injectable()
class GetBalanceWorkflow {
  constructor (
    @inject('INetworkTokenService')
    private readonly tokenService: INetworkTokenService,
    @inject('IBlockDaterService')
    private readonly blockDaterService: IBlockDaterService
  ) {}

  public async executeJob (jobId: string): Promise<Record<string, string[]>> {
    const jobService = container.resolve<IJobService>('IJobService')

    const jobDetails = await jobService.getJobById(jobId)

    if (jobDetails === null) {
      throw new InternalError('Job not found', ErrorCodes.JOB_NOT_FOUND)
    }

    const tokensList = await this.tokenService.fetchTokensList()

    const { config } = jobDetails
    const { accounts, startDate, endDate } = JSON.parse(
      config as string
    ) as IConfig

    const dateUtils = new DateUtils()
    const uniqueNetworkList = new Set(
      accounts.map(({ networkId }) => networkId)
    )
    const dateList = dateUtils.getEndOfMonthDateList(startDate, endDate)
    console.log({ uniqueNetworkList, dateList })

    const blocksList = [] as Array<Promise<BlockDTO[]>>

    Array.from(uniqueNetworkList).forEach((networkId) => {
      blocksList.push(this.blockDaterService.getBlockNumbersInRange(
        networkId,
        startDate,
        endDate
      ))
    })

    const resolvedBlockNumbers = (await Promise.all(blocksList)).flat(1)
    console.log(JSON.stringify(resolvedBlockNumbers, null, 2))

    // dateList.forEach((date) => {
    //   Array.from(uniqueNetworkList).forEach((networkId) => {
    //     requests.push(this.blockDaterService.getBlockNumberFromDate(networkId, date))
    //   })
    // })

    const multiCallService =
      container.resolve<IMultiCallService>('IMultiCallService')

    // TODO: Batch and use Temporal Activities

    // TODO: check if exists in cache, if not, fetch and save to cache
    const balanceRequests = [] as Array<Promise<void>>
    resolvedBlockNumbers.forEach(({ blockNumber, networkId, timestamp }) => {
      balanceRequests.push(multiCallService.getBalanceAtBlock(
        networkId,
        accounts.map((account) => account.address),
        tokensList.filter(
          ({ symbol, networkId: tokenNetworkId, address }) =>
            (networkId === tokenNetworkId && symbol === 'USDC') || (address === '0x0000000000000000000000000000000000000000')
        ),
        blockNumber
      ))
    })

    const balanceResponse = await Promise.all(balanceRequests)

    console.log(JSON.stringify(balanceResponse, null, 2))

    return {}
  }
}

export { GetBalanceWorkflow }

// console.log(JSON.stringify({ accountsGroupedByNetworkId }))
// const accountsGroupedByNetworkId = accounts.reduce<Record<string, Array<{ key: string, address: string, networkId: string }>>>((groups, account) => {
//   if (groups[account.networkId] === undefined) {
//     groups[account.networkId] = []
//   }
//   groups[account.networkId].push({
//     key: `${account.networkId}#${account.address}`,
//     address: account.address,
//     networkId: account.networkId
//   })
//   return groups
// }, {})
