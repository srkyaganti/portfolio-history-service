class TokenDTO {
  networkId: number
  address: string
  name: string
  symbol: string
  decimals: number

  constructor (data: any) {
    this.networkId = data.networkId
    this.address = data.address
    this.name = data.name
    this.symbol = data.symbol
    this.decimals = data.decimals
  }
}

export default TokenDTO
