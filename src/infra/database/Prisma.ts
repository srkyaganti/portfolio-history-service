import { PrismaClient } from '@prisma/client'
import { singleton } from 'tsyringe'

@singleton()
class PrismaFactory {
  readonly instance: PrismaClient

  constructor () {
    this.instance = new PrismaClient()
  }

  // public getInstance (): PrismaClient {
  //   return this.instance
  // }

  // public static getInstance (): PrismaClient {
  //   // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
  //   if (!Prisma.instance) {
  //     Prisma.instance = new PrismaClient({
  //       log: []
  //     })
  //   }

  //   return Prisma.instance
  // }
}

export default PrismaFactory
