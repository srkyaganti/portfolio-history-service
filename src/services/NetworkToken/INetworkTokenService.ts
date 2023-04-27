import { type INetworkToken } from './INetworkTokenRepository'

interface INetworkTokenService {
  fetchTokensList: (
    networkId: string,
    tenantId?: string
  ) => Promise<INetworkToken[]>
}
export { type INetworkTokenService }
