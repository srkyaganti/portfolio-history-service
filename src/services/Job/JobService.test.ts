import chaiAsPromised from 'chai-as-promised'
// import { assert, expect } from 'chai'
import chai from 'chai'
import { plainToClass } from 'class-transformer'
import { addMonths, getTime } from 'date-fns'
import 'mocha'
import 'reflect-metadata'
import { container } from 'tsyringe'
import { v4 as uuid4 } from 'uuid'
import { JobIntervalEnum } from '../../enums/Jobs'
import PrismaFactory from '../../infra/database/Prisma'
import { type ILogger } from '../../logger/ILogger'
import { JobRepository } from './JobRepository'
import JobRequestDTO from './JobRequestDTO'

import { injectDependencies } from '../../dependencies'

const expect = chai.expect
const assert = chai.assert

chai.use(chaiAsPromised as any)

describe('JobService', () => {
  const Prisma = new PrismaFactory()
  const JobRepo = new JobRepository(Prisma)
  let logger

  before(async () => {
    injectDependencies()
    logger = container.resolve<ILogger>('ILogger')
    logger.info('Resetting Database state:: ')
    await Prisma.instance.jobs.deleteMany({})
  })

  after(async () => {
    await Prisma.instance.$disconnect()
  })

  describe('- should create Job', () => {
    const startDate = Date.now()
    const startDateMillis = getTime(startDate)
    const endDateMillis = getTime(addMonths(startDate, 3))
    const data = {
      organisationId: uuid4(),
      accounts: [
        {
          networkId: '1',
          address: '0x0a4061B2511A51c240cd03a3e2f78B99dEc48553'
        }
      ],
      startDate: startDateMillis,
      endDate: endDateMillis,
      interval: JobIntervalEnum.MONTHLY
    }

    it('- should create job creation when required config is passed', async () => {
      const jobData = plainToClass(JobRequestDTO, data, {
        excludeExtraneousValues: true
      })
      const job = jobData.toModel()
      const createJobResponse = await JobRepo.create(job)
      assert.isNotNull(createJobResponse)
    })

    it('- should reject job creation when same configuration already exists', async () => {
      const jobData = plainToClass(JobRequestDTO, data, {
        excludeExtraneousValues: true
      })
      const job = jobData.toModel()
      await expect(JobRepo.create(job)).to.be.eventually.rejectedWith(Error)
    })

    it('- should throw error while job creation when required config is not passed', async () => {
      const jobData = plainToClass(JobRequestDTO, {
        ...data,
        startDate: undefined
      })
      expect(() => jobData.toModel()).to.throw(Error)
    })
  })

  describe('update job', () => {
    it('should update job status', async () => {
      // const data = {}
    })

    it('should throw error if job is not found', () => {})
  })
})
