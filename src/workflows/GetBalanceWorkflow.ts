import { type Prisma } from '@prisma/client'
import { plainToClass } from 'class-transformer'
import { container, inject, injectable } from 'tsyringe'
import ErrorCodes from '../errors/ErrorCodes'
import InternalError from '../errors/InternalError'
import { type IBalanceMulticallRequest } from '../interfaces/IBalanceMulticallRequest'
import { IBalanceSnapshotService } from '../interfaces/IBalanceSnapshotService'
import { IBigNumberUtils } from '../interfaces/IBigNumberUtils'
import { IBlockDaterService } from '../interfaces/IBlockDaterService'
import { type IConfig } from '../interfaces/IConfig'
import { type IJobService } from '../interfaces/IJobService'
import { type IMultiCallService } from '../interfaces/IMultiCallService'
import { type INetworkTokenPricingService } from '../interfaces/INetworkTokenPricingService'
import { INetworkTokenService } from '../interfaces/INetworkTokenService'
import { BalanceSnapshotDTO } from '../services/BalanceSnapshot/BalanceDTO'
import type BlockDTO from '../services/BlockchainBlocks/BlockDTO'
import DateUtils from '../utils/dateUtils'

@injectable()
class GetBalanceWorkflow {
  constructor (
    @inject('INetworkTokenService')
    private readonly tokenService: INetworkTokenService,
    @inject('INetworkTokenPricingService')
    private readonly networkTokenPricingService: INetworkTokenPricingService,
    @inject('IBlockDaterService')
    private readonly blockDaterService: IBlockDaterService,
    @inject('IMultiCallService')
    private readonly multiCallService: IMultiCallService,
    @inject('IBalanceSnapshotService')
    private readonly balanceSnapshotService: IBalanceSnapshotService,
    @inject('IBigNumberUtils')
    private readonly bigNumberUtils: IBigNumberUtils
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

    const blocksRequestList = [] as Array<Promise<BlockDTO[]>>

    Array.from(uniqueNetworkList).forEach((networkId) => {
      blocksRequestList.push(this.blockDaterService.getBlockNumbersInRange(
        networkId,
        startDate,
        endDate
      ))
    })

    const resolvedBlockNumbers = (await Promise.all(blocksRequestList)).flat(1)
    console.log({ resolvedBlockNumbers })
    // const pricingRequests = [] as Array<Promise<TokenPriceDTO[]>>

    // TODO: Batch and use Temporal Activities

    // TODO: check if exists in cache, if not, fetch and save to cache
    const balanceRequests = [] as Array<Promise<IBalanceMulticallRequest[]>>
    resolvedBlockNumbers.forEach(({ blockNumber, networkId, blockTimestamp }) => {
      // TODO: remove filter and batch tokens
      if (networkId === '137') {
        balanceRequests.push(this.multiCallService.getBalanceAtBlockForAccountsAndTokens(
          networkId,
          accounts.filter(({ networkId: accountNetworkId }) => accountNetworkId === networkId).map(({ address: accountAddress }) => accountAddress),
          tokensList.filter(({ symbol, networkId: tokenNetworkId }) => tokenNetworkId === '137'),
          blockNumber
        ))

        // && ['DAI', 'USDC', 'USDCx', 'MATIC', 'WETH'].includes(symbol)
        // console.log('Fetching token prices too')
        // tokensList.forEach(({ address: tokenAddress, symbol, networkId: tokenNetworkId }) => {
        //   if (tokenNetworkId !== '137' || !(['USDC', 'DAI', 'MATIC', 'USDCx']).includes(symbol)) return
        //   if (pricingRequests.length < 2) { pricingRequests.push(this.networkTokenPricingService.getTokenPrice(tokenNetworkId, tokenAddress, blockTimestamp)) }
        // })
      }
    })

    const getBlockTimestamp = (blockNumber: number): number => {
      const foundBlock = resolvedBlockNumbers.find(({ blockNumber: currBlockNumber }) => currBlockNumber === blockNumber)

      if (foundBlock === undefined || foundBlock === null) {
        throw new InternalError('Block not found', ErrorCodes.BLOCK_NOT_FOUND)
      }

      return foundBlock.blockTimestamp
    }

    const balanceResponse = (await Promise.all(balanceRequests)).flat(2)
    // console.log(JSON.stringify({ balanceResponse }, null, 2))

    const modifiedBalanceResponses = balanceResponse.map(({ tokenBalance, key }) => {
      const [networkId, tokenAddress, accountAddress, blockNumber] = key.split('#')
      const numBlockNumber = this.bigNumberUtils.from(blockNumber).toNumber()
      const decimals = 18
      const symbol = 'USD'
      const numDecimals = this.bigNumberUtils.from(decimals).toNumber()
      const tokenBalanceBN = this.bigNumberUtils.from(tokenBalance)
      const tokenBalanceInWei = tokenBalanceBN.div(this.bigNumberUtils.from(10).pow(numDecimals)).decimalPlaces(numDecimals)
      const balanceSnapshot = plainToClass(BalanceSnapshotDTO, {
        accountAddress,
        blockNumber: numBlockNumber,
        blockTimestamp: getBlockTimestamp(numBlockNumber),
        hashKey: key,
        jobsId: jobId,
        networkId,
        tokenAddress,
        tokenBalance: tokenBalanceInWei.toString(),
        fiatBalance: '0',
        priceSnapshot: {},
        tokenDetails: {
          symbol,
          tokenAddress,
          decimals
        }
      }, {
        excludeExtraneousValues: true
      }).toModel()

      return balanceSnapshot
    })

    // Save all snapshots to DB
    const balanceSnapshotCreateRequests = await this.balanceSnapshotService.createBalanceSnapshot(modifiedBalanceResponses as unknown as Prisma.BalanceSnapshotsCreateManyInput)

    const { count } = balanceSnapshotCreateRequests

    // TODO: correct return type
    return count as any
  }
}

export { GetBalanceWorkflow }
