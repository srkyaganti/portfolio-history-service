import 'mocha'
import { JobGranularityEnum } from '../../enums/Jobs'
import PrismaFactory from '../../infra/database/Prisma'
import { JobRepository } from '../../repositories/JobRepository'
import { type ICreateJobPostRequest } from '../../server/controllers/JobController'
import JobDTO from './JobDTO'

describe('JobService', () => {
  const Prisma = new PrismaFactory()
  const JobRepo = new JobRepository(Prisma)
  describe('should create Job', () => {
    it('should reject job creation when required config is passed', async () => {
      const data: ICreateJobPostRequest = {
        organisationId: '1234',
        accounts: [
          {
            networkId: '1',
            address: '0x0a4061B2511A51c240cd03a3e2f78B99dEc48553'
          }
        ],
        startDate: 1640995200000,
        endDate: 1675148400000,
        granularity: JobGranularityEnum.MONTHLY
      }

      const job = new JobDTO(data).toModel()
      await JobRepo.create(job)
    })
    it('should accept job creation when config with same configuration already exists', () => {})
    it('should reject job creation when required config is passed', () => {})
  })
})
