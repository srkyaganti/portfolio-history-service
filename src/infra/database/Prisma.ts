import { PrismaClient } from '@prisma/client'

class PrismaFactory {
  readonly instance: PrismaClient

  constructor() {
    if (!this.instance) {
      this.instance = new PrismaClient({
        log: [
          {
            emit: 'stdout',
            level: 'warn'
          },
          { emit: 'stdout', level: 'error' }
        ]
      })
    }
  }
}

export default PrismaFactory
