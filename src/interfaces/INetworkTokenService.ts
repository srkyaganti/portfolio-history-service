import type NetworkTokenDTO from '../services/NetworkToken/NetworkTokenDTO'

interface INetworkTokenService {
  fetchTokensList: (tenantId?: string) => Promise<NetworkTokenDTO[]>
}
export { type INetworkTokenService }
