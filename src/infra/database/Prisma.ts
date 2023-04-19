import { PrismaClient } from '@prisma/client'

class PrismaFactory {
  readonly instance: PrismaClient

  constructor() {
    this.instance = new PrismaClient()
  }
}

export default PrismaFactory
