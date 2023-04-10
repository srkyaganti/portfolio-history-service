import { IsOptional, IsString } from 'class-validator'

class IAccount {
  @IsString()
    networkId: string

  @IsString()
    address: string

  @IsOptional()
  @IsString()
    accountRefId?: string
}

export {
  type IAccount
}
