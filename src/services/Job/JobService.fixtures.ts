import { plainToClass } from 'class-transformer'
import { type CurrencyEnum } from '../../enums/Currency'
import { type JobIntervalEnum } from '../../enums/Jobs'
import JobRequestDTO from './JobRequestDTO'

const SAMPLE_CREATED_DATA = {
  id: 'e87c33c3-6bac-46bd-8bc1-2a10b83d2eb0',
  config: {
    tokens: [],
    endDate: 1648771200000,
    accounts: [
      {
        address: '0xbbFa09C4F305aC1Fa500Dde404390416Cc5656E3',
        networkId: '137',
        accountRefId: 'enuf__137__01'
      },
      {
        address: '0x4258728f8f49691e93b66dca848465bee6811d74',
        networkId: '137',
        accountRefId: 'enuf__137__02'
      }
    ],
    interval: 'MONTHLY',
    startDate: 1640995200000,
    currencies: ['USD']
  },
  status: 'COMPLETED',
  tenant: 'COINSHIFT_CORE',
  metadata: {
    data: {
      userData: {
        name: 'Rakesh',
        email: 'test@multisfe.finance',
        title: null,
        walletAddress: '0x7D88A80F7E1b1BD1fC6C77964A4C3cdE64B4D702'
      },
      accountsData: [
        {
          name: 'enuf__137__01',
          accountId: 'enuf__137__01',
          networkId: '137',
          accountAddress: '0xbbFa09C4F305aC1Fa500Dde404390416Cc5656E3'
        },
        {
          name: 'enuf__137__02',
          accountId: 'enuf__137__02',
          networkId: '137',
          accountAddress: '0x4258728f8f49691e93b66dca848465bee6811d74'
        }
      ],
      organisationData: {
        name: 'Perp DAO',
        slug: 'perp-dao-13095',
        organisationId: '4e99ece2-7199-4ad2-828a-8c0e8335cd5d'
      }
    },
    version: 1
  },
  s3FileID:
    'development/report_e87c33c3-6bac-46bd-8bc1-2a10b83d2eb0_test-job_1682058953783.json',
  createdAt: '2023-04-21 06:34:58.017000',
  updatedAt: '2023-04-21 06:35:55.835000',
  workflowId: 'GenerateReportWorkflow_e87c33c3-6bac-46bd-8bc1-2a10b83d2eb0',
  clientRefId: '444-555-666',
  subTenantId: 'abc-123-pqr'
}

const newJobData = {
  accounts: SAMPLE_CREATED_DATA.config.accounts,
  clientRefId: SAMPLE_CREATED_DATA.clientRefId,
  endDate: SAMPLE_CREATED_DATA.config.endDate,
  startDate: SAMPLE_CREATED_DATA.config.startDate,
  metadata: SAMPLE_CREATED_DATA.metadata,
  currencies: SAMPLE_CREATED_DATA.config.currencies as CurrencyEnum[],
  interval: SAMPLE_CREATED_DATA.config.interval as JobIntervalEnum,
  subTenantId: SAMPLE_CREATED_DATA.subTenantId,
  tenant: SAMPLE_CREATED_DATA.tenant,
  tokens: SAMPLE_CREATED_DATA.config.tokens as any
}

const newJobDataObject = plainToClass(JobRequestDTO, newJobData, {
  excludeExtraneousValues: true
})

export { SAMPLE_CREATED_DATA, newJobDataObject }
