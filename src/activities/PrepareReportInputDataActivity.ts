/**
 * NOTE: Here report refers to getting balances from chain and prices from pricing-service
 * for given accounts, token settings and time range with given granularity.
 */
import { Context } from "@temporalio/activity";
import { type IConfig } from "../config/IConfig";
import { InterActivityFileTypes } from "../enums/InterActivityFileTypes";
import { JobStatusEnum } from "../enums/Jobs";
import ErrorCodes from "../errors/ErrorCodes";
import NonRetryableActivityError from "../errors/NonRetryableActivityError";
import { type ILogger } from "../logger/ILogger";
import { CSLogger } from "../logger/Logger";
import BlockDaterService from "../services/BlockchainBlocks/BlockDaterService";
import { type BlockDTO } from "../services/BlockchainBlocks/BlockDTO";
import { type IBlockDaterService } from "../services/BlockchainBlocks/IBlockDaterService";
import { FileService } from "../services/File/FileService";
import { type IFileService } from "../services/File/IFileService";
import { type IJobService } from "../services/Job/IJobService";
import JobService from "../services/Job/JobService";
import { type INetworkToken, type IRequestToken } from "../services/NetworkToken/INetworkTokenRepository";
import { type INetworkTokenService } from "../services/NetworkToken/INetworkTokenService";
import { NetworkTokenService } from "../services/NetworkToken/NetworkTokenService";
import DateUtils from "../utils/dateUtils";
import { type IDateUtils } from "../utils/IDateUtils";
import { type IActivityRequest } from "./interfaces/IActivityRequest";
import { type IActivityResponse } from "./interfaces/IActivityResponse";
import {
  type IPrepareReportInputDataActivity,
  type IPrepareReportInputDataRequest,
  type IPrepareReportInputDataResponse
} from "./interfaces/IPrepareReportInputDataActivity";
import { PrepareReportInputDataActivityResponseDTO } from "./utils/PrepareReportInputDataActivityResponseDTO";

/**
 * usable fields, others should not be used
 *   tokens: {
 *     includes: Array<{ address: string, networkId: string }>
 *   }
 *   accounts: Array<{ address: string, networkId: string, accountRefId: string }>
 *   startDate: number
 *   endDate: number
 *   interval: JobIntervalEnum
 *   currencies: AllowedCurrenciesEnum[]
 */

class PrepareReportInputDataActivity
  implements IPrepareReportInputDataActivity
{
  private readonly jobService: IJobService
  private readonly blockDaterService: IBlockDaterService
  private readonly networkTokenService: INetworkTokenService
  private readonly fileService: IFileService
  private readonly dateUtils: IDateUtils
  private readonly logger: ILogger

  constructor() {
    this.jobService = new JobService()
    this.blockDaterService = new BlockDaterService()
    this.networkTokenService = new NetworkTokenService()
    this.fileService = new FileService()
    this.dateUtils = new DateUtils()
    this.logger = new CSLogger()
  }

  private async getFinalTokenMap(
    tokens: IRequestToken[],
    networksList: string[],
    workflowId: string,
    jobId: string
  ): Promise<Map<string, INetworkToken[]>> {
    const resultTokensNetworkMap = new Map<string, INetworkToken[]>()
    await Promise.all(
      networksList.map(async (networkId) => {
        const tokenSet = new Set<INetworkToken>()
        // fetch tokens for each network
        const networkTokensList =
          await this.networkTokenService.fetchTokensList(networkId)
        networkTokensList.forEach((tokenItem) => {
          tokenSet.add(tokenItem)
        })

        // TODO: add tokens from custom includes
        // const includesTokensByNetwork = groupBy(tokens, 'networkId')
        // ;(includesTokensByNetwork[networkId] ?? []).forEach(({ address }) => {
        //   tokenSet.add(address)
        // })
        const tokensArray = Array.from(tokenSet.values())
        resultTokensNetworkMap.set(networkId, tokensArray)

        this.logger.info(
          `Tokens count for ${networkId}:: ${tokensArray.length} workflowId: ${workflowId} jobId: ${jobId}`
        )
      })
    )

    return resultTokensNetworkMap
  }

  private async getBlockRequests(
    startDate: number,
    endDate: number,
    networksList: string[],
    workflowId: string,
    jobId: string
  ): Promise<BlockDTO[]> {
    const blocksRequestList = [] as BlockDTO[]
    const dateRangeList = this.dateUtils.getStartOfMonthDateList(
      startDate,
      endDate
    )

    // eslint-disable-next-line no-loops/no-loops
    for (const networkId of networksList) {
      // eslint-disable-next-line no-loops/no-loops
      for (const timestamp of dateRangeList) {
        this.logger.info(
          `Fetching block numbers for networkId:: ${networkId} ${timestamp} workflowId:${workflowId} jobId:${jobId}`
        )
        const resolvedBlock =
          await this.blockDaterService.getBlockNumberForDate(
            networkId,
            timestamp
          )
        blocksRequestList.push(resolvedBlock)
      }
    }
    return (await Promise.all(blocksRequestList)).flat(1)
  }

  public async run(
    input: IActivityRequest<IPrepareReportInputDataRequest>
  ): Promise<IActivityResponse<IPrepareReportInputDataResponse>> {
    /**
     * Reponsibilities
     * 1. get block number for time range for each network
     * 2. get token addresses for each network, honor includes, excludes
     * 3. transform the above data into a file
     * 4. package the file and store it in a file store
     * 5. return the file id and type
     */
    const { workflowExecution, attempt } = Context.current().info
    const workflowId = workflowExecution.workflowId
    const { jobId } = input.data
    const jobData = await this.jobService.getJobById(jobId)

    if (jobData == null) {
      throw new NonRetryableActivityError(
        `Job ID ${jobId} not found`,
        ErrorCodes.JOB_NOT_FOUND
      )
    }

    if (attempt <= 1) {
      switch (jobData.status) {
        case JobStatusEnum.CREATED:
          await this.jobService.updateJobStatus(JobStatusEnum.PENDING, jobId)
          break
        case JobStatusEnum.PENDING:
          throw new Error('Job is already running')
        case JobStatusEnum.COMPLETED:
          throw new Error('Job is already completed')
        case JobStatusEnum.FAILED:
          throw new Error('Job has failed')
        default:
          throw new Error('Job has an invalid status')
      }
    }

    const jobDataConfig = JSON.parse(JSON.stringify(jobData.config)) as IConfig

    const uniqueNetworkList = new Set(
      jobDataConfig.accounts.map(({ networkId }) => networkId)
    )

    const uniqueNetworkListArray = Array.from(uniqueNetworkList)

    const finalTokensMap = await this.getFinalTokenMap(
      jobDataConfig.tokens,
      uniqueNetworkListArray,
      workflowId,
      jobId
    )

    const blocksRequestList = await this.getBlockRequests(
      jobDataConfig.startDate,
      jobDataConfig.endDate,
      uniqueNetworkListArray,
      workflowId,
      jobId
    )
    const resolvedBlockNumbers = (await Promise.all(blocksRequestList)).flat(2)

    const workflowDataSnapshot = new PrepareReportInputDataActivityResponseDTO({
      accounts: jobDataConfig.accounts,
      blocks: resolvedBlockNumbers,
      currencies: jobDataConfig.currencies,
      endDate: jobDataConfig.endDate,
      interval: jobDataConfig.interval,
      jobId,
      startDate: jobDataConfig.startDate,
      tokens: Object.fromEntries(finalTokensMap.entries())
    })

    const fileKey = `activity_${jobId}_${workflowId}_${workflowExecution.runId}`
    const savedFileId = await this.fileService.saveFile(
      fileKey,
      workflowDataSnapshot,
      false
    )

    if (savedFileId == null) {
      return {
        success: false,
        errorCode: ErrorCodes.FAILED_TO_SAVE_FILE
      }
    }

    this.logger.info(
      `[PrepareReportInputDataActivity] saved data to file id:: ${savedFileId}`
    )

    return {
      success: true,
      output: {
        workflowId,
        fileId: savedFileId,
        fileType: InterActivityFileTypes.REPORT_INPUT_SNAPSHOT
      }
    }
  }
}

export { PrepareReportInputDataActivity }
