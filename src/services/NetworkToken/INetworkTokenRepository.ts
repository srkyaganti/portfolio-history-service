import { type NetworkTokenTypeEnum } from '../../enums/NetworkToken'

interface INetworkTokenRepository {
  fetchTokens: (networkId: string) => Promise<INetworkToken[]>
}

interface ICoinshiftCoreNetworkTokenRequest {
  networkId: string
}

// TODO: update response types
interface ICoinshiftCoreERC20NetworkTokenResponse {
  address: string
  decimal: number
  logoUrl: string
  name: string
  networkId: string
  symbol: string
  tokenType: NetworkTokenTypeEnum
}
interface ICoinshiftCoreNativeNetworkTokenResponse {
  address: string
  decimal: number
  logoUrl: string
  name: string
  networkId: string
  symbol: string
  tokenType: NetworkTokenTypeEnum
}
interface ICoinshiftCoreNetworkSuperTokenResponse {
  address: string
  decimal: number
  logoUrl: string
  name: string
  networkId: string
  symbol: string
  tokenType: NetworkTokenTypeEnum
}

type PossibleCoinshiftCoreNetworkTokenResponseType =
  | ICoinshiftCoreERC20NetworkTokenResponse
  | ICoinshiftCoreNativeNetworkTokenResponse
  | ICoinshiftCoreNetworkSuperTokenResponse

interface ICoinshiftCoreNetworkTokenResponse {
  success: boolean
  data: PossibleCoinshiftCoreNetworkTokenResponseType[]
}

interface IRequestToken {
  address: string
  networkId: string
}

interface INetworkToken {
  address: string
  decimals: number
  name: string
  symbol: string
  tokenType: NetworkTokenTypeEnum
  logoUrl: string
  networkId: string
}

export type {
  ICoinshiftCoreNetworkTokenRequest,
  ICoinshiftCoreNetworkTokenResponse,
  INetworkToken,
  INetworkTokenRepository,
  IRequestToken,
  PossibleCoinshiftCoreNetworkTokenResponseType
}
