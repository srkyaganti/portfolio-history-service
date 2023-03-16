import { IsString } from 'class-validator'

class IAccount {
  @IsString()
    networkId: string

  @IsString()
    address: string
}

export {
  type IAccount
}
