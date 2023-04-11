interface INetworkTokenService {
  fetchTokensList: (networkId: string, tenantId?: string) => Promise<string[]>
}
export { type INetworkTokenService }
