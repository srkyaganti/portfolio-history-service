import { inject, injectable } from 'tsyringe'
import { INetworkTokenService } from '../interfaces/INetworkTokenService'
import { BaseActivity } from './BaseActivity'

@injectable()
class ResolveTokenListActivity extends BaseActivity {
  constructor (@inject('INetworkTokenService') private readonly tokenListResolver: INetworkTokenService) {
    super()
  }

  async execute (): Promise<void> {
    // const tokenList = await this.tokenListResolver.fetchTokensList()
    console.log('hello from ResolveTokenListActivity')
  }
}

export {
  ResolveTokenListActivity
}
