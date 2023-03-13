import { container, inject, injectable } from 'tsyringe'
import Web3 from 'web3'
import { } from 'web3-eth'
import ErrorCodes from '../../errors/ErrorCodes'
import InternalError from '../../errors/InternalError'
import { IJobService } from '../../interfaces/IJobService'
import { type IMultiCallService } from '../../interfaces/IMultiCallService'
import { INetworkTokenService } from '../../interfaces/INetworkTokenService'
import JobDTO from '../../services/Job/JobDTO'

@injectable()
class GetBalanceWorkflow {
  private readonly jobService: IJobService
  private readonly tokenService: INetworkTokenService

  constructor (
  @inject('IWeb3JS') web3Js: Web3,
    @inject('IJobService') private readonly _jobService: IJobService,
    @inject('INetworkTokenService') private readonly _tokenService: INetworkTokenService
  ) {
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

    const multiCallService = container.resolve<IMultiCallService>('IMultiCallService')
    const balances = await multiCallService.getBalanceAtBlock(
      '1',
      accounts.map((account) => account.address),
      tokensList.filter(t => ['0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', '0x6B175474E89094C44Da98b954EedeAC495271d0F'].includes(t.address)),
      16819185
    )
    console.log(JSON.stringify({ balances }))

    // console.log(JSON.stringify({ accountsGroupedByNetworkId }))
  }
}

export { GetBalanceWorkflow }
