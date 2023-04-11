import { type Prisma } from '@prisma/client'
import { plainToClass } from 'class-transformer'
import { endOfDay } from 'date-fns'
import { inject, injectable } from 'tsyringe'
import { v4 as uuid4 } from 'uuid'
import { JobStatusEnum } from '../enums/Jobs'
import ErrorCodes from '../errors/ErrorCodes'
import InternalError from '../errors/InternalError'
import { type IBalanceMulticallRequest } from '../interfaces/IBalanceMulticallRequest'
import { IBalanceSnapshotService } from '../interfaces/IBalanceSnapshotService'
import { IBigNumberUtils } from '../interfaces/IBigNumberUtils'
import { IBlockDaterService } from '../interfaces/IBlockDaterService'
import { type IConfig } from '../interfaces/IConfig'
import { IFileService } from '../interfaces/IFileService'
import { type IJobService } from '../interfaces/IJobService'
import { type IMultiCallService } from '../interfaces/IMultiCallService'
import { type INetworkTokenPricingService } from '../interfaces/INetworkTokenPricingService'
import { INetworkTokenService } from '../interfaces/INetworkTokenService'
import { type IReportData } from '../interfaces/IReportData'
import { BalanceSnapshotDTO } from '../services/BalanceSnapshot/BalanceDTO'
import type BlockDTO from '../services/BlockchainBlocks/BlockDTO'
import type TokenPriceDTO from '../services/NetworkTokenPricing/TokenPriceDTO'
import DateUtils from '../utils/dateUtils'

// TODO: Move to config
const tempAllowedTokens = ['DAI', 'USDC', 'USDCx', 'MATIC', 'ETH', 'WETH']
const tempAllowedNetworks = [
  '1',
  '137',
  '10',
  '56',
  '43114',
  '42161',
  '100',
  '5',
]

@injectable()
class GetBalanceWorkflow {
  constructor(
    @inject('IJobService')
    private readonly jobService: IJobService,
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
    private readonly bigNumberUtils: IBigNumberUtils,

    @inject('IFileService')
    private readonly fileService: IFileService
  ) {}

  public async executeJob(jobId: string): Promise<Record<string, string[]>> {
    const jobDetails = await this.jobService.getJobById(jobId)

    if (jobDetails === null) {
      throw new InternalError('Job not found', ErrorCodes.JOB_NOT_FOUND)
    }

    switch (jobDetails.status) {
      case JobStatusEnum.CREATED:
        await this.jobService.updateJobStatus(JobStatusEnum.RUNNING, jobId)
        break
      case JobStatusEnum.RUNNING:
        throw new Error('Job is already running')
      case JobStatusEnum.COMPLETED:
        throw new Error('Job is already completed')
      case JobStatusEnum.FAILED:
        throw new Error('Job has failed')
      default:
        throw new Error('Job has an invalid status')
    }

    const { config } = jobDetails
    const { accounts, startDate, endDate } = JSON.parse(
      config as string
    ) as IConfig

    const dateUtils = new DateUtils()

    const uniqueNetworkList = new Set(
      accounts.map(({ networkId }) => networkId)
    )

    const dateList = dateUtils.getStartOfMonthDateList(startDate, endDate)
    console.log({ uniqueNetworkList, dateList })

    const blocksRequestList = [] as Array<Promise<BlockDTO[]>>

    Array.from(uniqueNetworkList).forEach((networkId) => {
      blocksRequestList.push(
        this.blockDaterService.getBlockNumbersInRange(
          networkId,
          startDate,
          endDate
        )
      )
    })

    const resolvedBlockNumbers = (await Promise.all(blocksRequestList)).flat(1)

    const pricingRequests: Array<Promise<TokenPriceDTO>> = []

    // TODO: Batch and use Temporal Activities

    // TODO: check if exists in cache, if not, fetch and save to cache
    const balanceRequests: Array<Promise<IBalanceMulticallRequest[]>> = []

    const tokensList = await this.tokenService.fetchTokensList('137')
    resolvedBlockNumbers.forEach(
      ({ blockNumber, networkId, blockTimestamp }) => {
        // const filteredTokenList = tokensList.filter(({ networkId: tokenNetworkId, symbol: tokenSymbol }) => {
        //   if (!Array.from(uniqueNetworkList).includes(tokenNetworkId)) return false
        //   if (!tempAllowedNetworks.includes(tokenNetworkId)) return false
        //   if (!tempAllowedTokens.includes(tokenSymbol)) return false
        //   return true
        // })
        // TODO: remove filter and batch tokens
        balanceRequests.push(
          this.multiCallService.getBalanceAtBlockForAccountsAndTokens(
            networkId,
            accounts
              .filter(
                ({ networkId: accountNetworkId }) =>
                  accountNetworkId === networkId
              )
              .map(({ address: accountAddress }) => accountAddress),
            tokensList,
            blockNumber
          )
        )

        // && ['DAI', 'USDC', 'USDCx', 'MATIC', 'WETH'].includes(symbol)
        // console.log('Fetching token prices too')
        tokensList.forEach((tokenAddress) => {
          // console.log(`Allowing token from network ${tokenNetworkId} with symbol ${symbol}`)

          pricingRequests.push(
            this.networkTokenPricingService.getTokenPriceAtNearestTimestamp(
              networkId,
              tokenAddress,
              blockTimestamp
            )
          )
        })
      }
    )

    const getBlockTimestamp = (blockNumber: number): number => {
      const foundBlock = resolvedBlockNumbers.find(
        ({ blockNumber: currBlockNumber }) => currBlockNumber === blockNumber
      )

      if (foundBlock === undefined || foundBlock === null) {
        throw new InternalError('Block not found', ErrorCodes.BLOCK_NOT_FOUND)
      }

      return foundBlock.blockTimestamp
    }

    // const getTokenByAddress = (searchTokenAddress: string, searchNetworkId: string): NetworkTokenDTO | undefined => {
    //   return tokensList.find(({ address: tokenAddress, networkId: tokenNetworkId }) => tokenAddress.toLowerCase() === searchTokenAddress.toLowerCase() && tokenNetworkId === searchNetworkId)
    // }

    const getTokenPrice = (
      tokenAddress: string,
      networkId: string,
      blockTimestamp: number,
      pricingResponses: TokenPriceDTO[]
    ): TokenPriceDTO | undefined => {
      return pricingResponses.find((obj) => {
        return (
          obj.tokenDetails.address.toLowerCase() ===
            tokenAddress.toLowerCase() &&
          obj.tokenDetails.chain_id === networkId &&
          obj.timestamp === blockTimestamp
        )
      })
    }

    console.log(
      `Pricing Requests: ${pricingRequests.length} Balance Requests: ${balanceRequests.length}`
    )

    const balanceResponse = (await Promise.all(balanceRequests)).flat(2)
    const pricingResponses = (await Promise.all(pricingRequests)).flat(2)

    const modifiedBalanceResponses = balanceResponse.map(
      ({ tokenBalance, key }) => {
        const [networkId, tokenAddress, accountAddress, blockNumber] =
          key.split('#')
        const numBlockNumber = this.bigNumberUtils.from(blockNumber).toNumber()
        // const tokenDetails = getTokenByAddress(tokenAddress, networkId)
        const blockTimestamp = getBlockTimestamp(numBlockNumber)

        const tokenPriceData = getTokenPrice(
          tokenAddress,
          networkId,
          blockTimestamp,
          pricingResponses
        )
        if (tokenPriceData === undefined)
          throw new Error(
            `Token Price not found ${tokenAddress} ${networkId} ${blockTimestamp}`
          )
        const {
          tokenDetails,
          currency,
          bucketedTimestamp,
          createdAt,
          price,
          provider,
          providerLastUpdatedAt,
          requestedTimestamp,
        } = tokenPriceData

        const decimals = tokenDetails.decimals ?? 18
        const symbol = tokenDetails.symbol ?? 'USD'
        const numDecimals = this.bigNumberUtils.from(decimals).toNumber()
        const tokenBalanceBN = this.bigNumberUtils.from(tokenBalance)
        const tokenBalanceInWei = tokenBalanceBN
          .div(this.bigNumberUtils.from(10).pow(numDecimals))
          .decimalPlaces(numDecimals)

        const fiatValue = tokenBalanceInWei.multipliedBy(price).toString()

        const balanceSnapshot = plainToClass(
          BalanceSnapshotDTO,
          {
            accountAddress,
            accountRefId: uuid4(), // TODO: getAccountRefId from jobDetails Metadata
            blockNumber: numBlockNumber,
            blockTimestamp,
            hashKey: key,
            jobsId: jobId,
            networkId,
            endOfDayTimestamp: endOfDay(blockTimestamp).getTime(),
            tokenAddress,
            tokenBalance: tokenBalanceInWei.toString(),
            fiatBalance: fiatValue,
            priceSnapshot: {
              bucketedTimestamp,
              createdAt,
              currency,
              price,
              provider,
              providerLastUpdatedAt,
              requestedTimestamp,
            },
            tokenDetails: {
              symbol,
              tokenAddress,
              decimals,
            },
          },
          {
            excludeExtraneousValues: true,
          }
        )

        return balanceSnapshot
      }
    )

    // Save all snapshots to DB
    const balanceSnapshotCreateRequests =
      await this.balanceSnapshotService.createBalanceSnapshot(
        modifiedBalanceResponses as unknown as Prisma.BalanceSnapshotsCreateManyInput
      )

    // TODO: fetch existing balances from DB and merge with new balances
    // Save report to S3

    const buildReportData = (snapshots: BalanceSnapshotDTO[]): IReportData => {
      const reportData = {
        tenant: jobDetails.tenant,
        subTenantId: jobDetails.subTenantId,
        clientRefId: jobDetails.clientRefId,
        data: snapshots,
        jobId: jobDetails.id,
        metadata: jobDetails.metadata,
      }

      return reportData
    }

    const fileResponse = await this.fileService.saveFile(
      jobId,
      buildReportData(modifiedBalanceResponses)
    )

    let jobStatusResponse

    if (fileResponse !== null) {
      const fileIdUpdateResponse = await this.jobService.updateJobFileId(
        fileResponse,
        jobId
      )
      if (fileIdUpdateResponse !== null) {
        jobStatusResponse = await this.jobService.updateJobStatus(
          JobStatusEnum.COMPLETED,
          jobId
        )
      }
    } else {
      jobStatusResponse = await this.jobService.updateJobStatus(
        JobStatusEnum.FAILED,
        jobId
      )
    }

    console.log({ jobStatusResponse })

    const { count } = balanceSnapshotCreateRequests

    // TODO: Mark job as completed

    // TODO: correct return type
    return count as any
  }
}

export { GetBalanceWorkflow }
