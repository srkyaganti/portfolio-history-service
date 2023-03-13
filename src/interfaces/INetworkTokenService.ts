import type NetworkTokenDTO from '../services/NetworkToken/NetworkTokenDTO'

interface INetworkTokenService {
  fetchTokensListFromCoinshiftCore: (orgId?: string) => Promise<NetworkTokenDTO[]>
}
export { type INetworkTokenService }
