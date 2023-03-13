import { container, inject, injectable } from 'tsyringe'
import Web3 from 'web3'
import ErrorCodes from '../../errors/ErrorCodes'
import InternalError from '../../errors/InternalError'
import { IJobService } from '../../interfaces/IJobService'
import { INetworkTokenService } from '../../interfaces/INetworkTokenService'
import JobDTO from '../../services/Job/JobDTO'

@injectable()
class GetBalanceWorkflow {
  private readonly web3: Web3
  private readonly jobService: IJobService
  private readonly tokenService: INetworkTokenService

  constructor (
  @inject('IWeb3JS') _web3Js: Web3,
    @inject('IJobService') private readonly _jobService: IJobService,
    @inject('INetworkTokenService') private readonly _tokenService: INetworkTokenService
  ) {
    this.web3 = _web3Js
    this.jobService = _jobService
    this.tokenService = _tokenService
  }

  public async executeJob (jobId: string): Promise<void> {
    const jobService = container.resolve<IJobService>('IJobService')
    const jobDetails = await jobService.getJobById(jobId)

    const tokensList = await this.tokenService.fetchTokensListFromCoinshiftCore()
    console.log(JSON.stringify({ tokensList: tokensList.slice(0, 5) }))
    if (jobDetails === null) { throw new InternalError('Job not found', ErrorCodes.JOB_NOT_FOUND) }

    const { config } = new JobDTO(jobDetails)
    const { accounts } = config
    const accountsGroupedByNetworkId = accounts.reduce<Record<string, Array<{ key: string, address: string, networkId: string }>>>((groups, account) => {
      if (groups[account.networkId] === undefined) {
        groups[account.networkId] = []
      }
      groups[account.networkId].push({
        key: `${account.networkId}#${account.address}`,
        address: account.address,
        networkId: account.networkId
      })
      return groups
    }, {})

    console.log(JSON.stringify({ accountsGroupedByNetworkId }))
  }
}

export { GetBalanceWorkflow }
