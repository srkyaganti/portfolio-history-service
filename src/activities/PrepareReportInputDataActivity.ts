/**
 * NOTE: Here report refers to getting balances from chain and prices from pricing-service
 * for given accounts, token settings and time range with given granularity.
 */
import { Context } from '@temporalio/activity'
import { groupBy } from 'lodash'
import { inject, injectable } from 'tsyringe'
import { InterActivityFileTypes } from '../enums/InterActivityFileTypes'
import ErrorCodes from '../errors/ErrorCodes'
import NonRetryableActivityError from '../errors/NonRetryableActivityError'
import { IBlockDaterService } from '../interfaces/IBlockDaterService'
import { type IConfig } from '../interfaces/IConfig'
import { IFileService } from '../interfaces/IFileService'
import { IJobService } from '../interfaces/IJobService'
import { type IRequestToken } from '../interfaces/INetworkTokenRepository'
import { INetworkTokenService } from '../interfaces/INetworkTokenService'
import type BlockDTO from '../services/BlockchainBlocks/BlockDTO'
import { type IActivityRequest } from './interfaces/IActivityRequest'
import { type IActivityResponse } from './interfaces/IActivityResponse'
import {
  type IPrepareReportInputDataActivity,
  type IPrepareReportInputDataRequest,
  type IPrepareReportInputDataResponse
} from './interfaces/IPrepareReportInputDataActivity'

/**
 * usable fields, others should not be used
 * TODO: may be create another interface to enforce the above statement
 *
 *   tokens: {
 *     includes: Array<{ address: string, networkId: string }>
 *   }
 *   accounts: Array<{ address: string, networkId: string, accountRefId: string }>
 *   startDate: number
 *   endDate: number
 *   interval: JobIntervalEnum
 *   currencies: AllowedCurrenciesEnum[]
 */

@injectable()
class PrepareReportInputDataActivity
  implements IPrepareReportInputDataActivity
{
  constructor(
    @inject('IJobService')
    private readonly jobService: IJobService,
    @inject('IBlockDaterService')
    private readonly blockDaterService: IBlockDaterService,

    @inject('INetworkTokenService')
    private readonly networkTokenService: INetworkTokenService,

    @inject('IFileService')
    private readonly fileService: IFileService
  ) {}

  private async getFinalTokenMap(
    tokens: IRequestToken[],
    networksList: string[]
  ): Promise<Map<string, string[]>> {
    const includesTokensByNetwork = groupBy(tokens, 'networkId')
    const resultTokensNetworkMap = new Map<string, string[]>()
    await Promise.all(
      networksList.map(async (networkId) => {
        const tokenSet = new Set<string>()
        // fetch tokens for each network
        const networkTokensList =
          await this.networkTokenService.fetchTokensList(networkId)
        networkTokensList.forEach((tokenAddress) => {
          tokenSet.add(tokenAddress)
        })

        // add tokens from custom includes
        includesTokensByNetwork[networkId].forEach(({ address }) => {
          tokenSet.add(address)
        })

        resultTokensNetworkMap.set(networkId, Array.from(tokenSet.values()))
      })
    )

    return resultTokensNetworkMap
  }

  private async getBlockRequests(
    startDate: number,
    endDate: number,
    networksList: string[]
  ): Promise<BlockDTO[]> {
    const blocksRequestList = [] as Array<Promise<BlockDTO[]>>
    networksList.forEach((networkId) => {
      blocksRequestList.push(
        this.blockDaterService.getBlockNumbersInRange(
          networkId,
          startDate,
          endDate
        )
      )
    })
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
    const { taskToken, activityId } = Context.current().info
    const { jobId } = input.data

    console.log({ jobId, activityId, taskToken })

    const jobData = await this.jobService.getJobById(jobId)
    if (jobData == null) {
      throw new NonRetryableActivityError(
        `Job ID ${jobId} not found`,
        ErrorCodes.JOB_NOT_FOUND
      )
    }

    const { accounts, tokens, currencies, interval, endDate, startDate } =
      JSON.parse(jobData.config as string) as IConfig

    const uniqueNetworkList = new Set(
      accounts.map(({ networkId }) => networkId)
    )

    const uniqueNetworkListArray = Array.from(uniqueNetworkList)

    const finalTokensMap = await this.getFinalTokenMap(
      tokens,
      uniqueNetworkListArray
    )
    const blocksRequestList = await this.getBlockRequests(
      startDate,
      endDate,
      uniqueNetworkListArray
    )
    const resolvedBlockNumbers = (await Promise.all(blocksRequestList)).flat(2)

    const workflowDataSnapshot = JSON.stringify({
      accounts,
      blocks: resolvedBlockNumbers,
      currencies,
      interval,
      jobId,
      endDate,
      startDate,
      tokens: Object.fromEntries(finalTokensMap.entries())
    })

    const savedFileId = await this.fileService.saveFile(
      `${jobId}_${activityId}`,
      workflowDataSnapshot
    )

    return {
      success: false,
      errorCode: ErrorCodes.ACTIVITY_NOT_IMPLEMENTED,
      output: {
        fileId: savedFileId,
        fileType: InterActivityFileTypes.REPORT_INPUT_SNAPSHOT
      }
    }
  }
}

export { PrepareReportInputDataActivity }
