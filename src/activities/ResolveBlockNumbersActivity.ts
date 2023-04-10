import { inject } from 'tsyringe'
import { IBlockchainBlocksService } from '../interfaces/IBlockchainBlocksService'

class ResolveBlockNumberActivity {
  constructor (@inject('IBlockchainBlocksService') private readonly blockNumberResolver: IBlockchainBlocksService) {}

  async execute (timestamp: number): Promise<number> {
    // const blockNumber = await this.blockNumberResolver.
    console.log('hello from ResolveBlockNumberActivity')
    return 42
  }
}

export { ResolveBlockNumberActivity }
