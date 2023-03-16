import type NetworkTokenDTO from '../services/NetworkToken/NetworkTokenDTO'

interface INetworkTokenService {
  fetchTokensList: (orgId?: string) => Promise<NetworkTokenDTO[]>
}
export { type INetworkTokenService }
