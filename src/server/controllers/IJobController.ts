import {
  type AllowedCurrenciesEnum,
  type AllowedTenantsEnum,
  type JobIntervalEnum
} from '../../enums/Jobs'

interface ICreateJobPostRequest {
  organisationId: string
  accounts: Array<{ networkId: string; address: string }>
  startDate: number
  endDate: number
  interval: JobIntervalEnum
  // // id: string
  // status?: JobStatusEnum
}

interface IGetJobByIdRequest {
  id: string
}

interface IPostNewJobRequest {
  tenant: AllowedTenantsEnum
  subTenantId: string
  clientRefId: string
  tokens: {
    includes: Array<{ address: string; networkId: string }>
  }
  accounts: Array<{ address: string; networkId: string; accountRefId: string }>
  startDate: number
  endDate: number
  interval: JobIntervalEnum
  currencies: AllowedCurrenciesEnum[]
  metadata?: any
}

export {
  type ICreateJobPostRequest,
  type IGetJobByIdRequest,
  type IPostNewJobRequest
}
