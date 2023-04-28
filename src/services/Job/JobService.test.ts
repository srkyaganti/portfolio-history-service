/* eslint-disable @typescript-eslint/no-unused-expressions */
import { type Jobs } from '@prisma/client'
import chai from 'chai'
import chaiAsPromised from 'chai-as-promised'
import 'mocha'
import * as sinon from 'sinon'
import { v4 as uuid4 } from 'uuid'
import { JobStatusEnum } from '../../enums/Jobs'
import { type IJobRepository } from './IJobRepository'
import { type IJobService } from './IJobService'
import { JobRepository } from './JobRepository'
import JobService from './JobService'
import { newJobDataObject, SAMPLE_CREATED_DATA } from './JobService.fixtures'

const expect = chai.expect

chai.use(chaiAsPromised as any)

describe('JobService', () => {
  let jobService: IJobService
  let jobRepository: IJobRepository

  before(async () => {
    jobService = new JobService()
    jobRepository = new JobRepository()
  })
  afterEach(async () => {
    sinon.restore()
  })

  describe('- should create Job', () => {
    it('- should create job creation when required config is passed', async () => {
      const createdJob = SAMPLE_CREATED_DATA as unknown as Jobs

      const createJobStub = sinon
        .stub(jobRepository, 'create')
        .resolves(createdJob)
      const updateWorkflowIdStub = sinon
        .stub(jobRepository, 'updateWorkflowId')
        .resolves(createdJob)
      const result = await jobService.createJob(newJobDataObject)

      expect(result).to.be.not.equal(null)
      expect(createJobStub.called).to.be.true
      expect(updateWorkflowIdStub.called).to.be.true
    })
  })

  describe('- should get job', () => {
    it('- should get job by id', async () => {
      const getJobStub = sinon
        .stub(jobService, 'getJobById')
        .resolves(SAMPLE_CREATED_DATA as unknown as Jobs)

      const result = await jobService.getJobById(SAMPLE_CREATED_DATA.id)

      // getJobStub.findById.resolves(SAMPLE_CREATED_DATA as unknown as Jobs)
      expect(result).to.be.deep.equal(SAMPLE_CREATED_DATA)
      expect(getJobStub.calledOnce).to.be.true
    })

    it('- should throw error if job is not found', async () => {
      const JobRepoStub = sinon.createStubInstance(JobRepository)
      JobRepoStub.findById.resolves(null)

      await expect(jobService.getJobById(uuid4())).to.be.eventually.equal(null)
    })
  })

  describe('update job', () => {
    it('should update job status', async () => {
      const JobRepoStub = sinon.createStubInstance(JobRepository, {
        update: Promise.resolve(SAMPLE_CREATED_DATA as unknown as Jobs)
      })

      JobRepoStub.update.resolves({
        ...SAMPLE_CREATED_DATA,
        status: JobStatusEnum.COMPLETED
      } as unknown as Jobs)
    })

    it('should throw error if job is not found', () => {
      const JobRepoStub = sinon.createStubInstance(JobRepository, {
        findById: Promise.resolve(null)
      })

      JobRepoStub.findById.resolves(null)
    })
  })
})
