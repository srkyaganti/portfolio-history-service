import { type Prisma } from '@prisma/client'
import chai from 'chai'
import chaiAsPromised from 'chai-as-promised'
import { plainToClass } from 'class-transformer'
import 'reflect-metadata'
import { v4 as uuid4 } from 'uuid'
import PrismaFactory from '../../infra/database/Prisma'
import { BalanceSnapshotDTO } from './BalanceDTO'
import { BalanceSnapshotRepository } from './BalanceSnapshotRepository'

const expect = chai.expect
const assert = chai.assert
chai.use(chaiAsPromised as any)

const jobId = uuid4()

describe('BalanceSnapshotService', () => {
  const Prisma = new PrismaFactory()
  const BalanceSnapshotRepo = new BalanceSnapshotRepository(Prisma)

  before(async () => {
    console.log('Resetting Database state:: ')
    await Prisma.instance.balanceSnapshots.deleteMany({})
  })

  after(async () => {
    await Prisma.instance.$disconnect()
  })

  describe('- should create BalanceSnapshot', () => {
    const balanceSnapshotData = {
      accountAddress: '0x4258728f8f49691e93b66dca848465bee6811d74',
      blockNumber: 26609542,
      blockTimestamp: 1648800644000,
      hashKey:
        '137#0x8f3cf7ad23cd3cadbd9735aff958023239c6a063#0x4258728f8f49691e93b66dca848465bee6811d74#26609542',
      jobsId: jobId,
      networkId: '137',
      tokenAddress: '0x8f3cf7ad23cd3cadbd9735aff958023239c6a063',
      tokenBalance: '7.585344749949278355',
      fiatBalance: '7.608372681455223623836049860699905',
      priceSnapshot: {
        bucketedTimestamp: '2022-04-01T08:10:00Z',
        createdAt: '2023-03-31T08:21:50.964Z',
        currency: 'USD',
        price: 1.003035845075611,
        provider: 'COIN_GECKO',
        providerLastUpdatedAt: '2022-03-31T18:30:00Z',
        requestedTimestamp: '2022-04-01T13:40:44+05:30'
      },
      tokenDetails: {
        symbol: 'DAI',
        decimals: 18,
        tokenAddress: '0x8f3cf7ad23cd3cadbd9735aff958023239c6a063'
      }
    }

    it('- should insert balance snapshot when required data is passed', async () => {
      const balanceSnapshotObject = plainToClass(
        BalanceSnapshotDTO,
        balanceSnapshotData,
        { excludeExtraneousValues: true }
      )

      const balanceSnapshot = await BalanceSnapshotRepo.createMany([
        balanceSnapshotObject
      ] as unknown as Prisma.BalanceSnapshotsCreateManyInput)
      assert.isNotNull(balanceSnapshot)

      const balanceSnapshotCount =
        await Prisma.instance.balanceSnapshots.count()
      expect(balanceSnapshotCount).to.be.eq(1)

      const balanceSnapshotItem =
        await BalanceSnapshotRepo.getMatchingBalanceSnapshotsByHashKey(
          balanceSnapshotData.hashKey
        )
      assert.isNotEmpty(balanceSnapshotItem)
    })
  })
})
