// list of all possible routes:
//  GET    /api/v1/jobs
//  POST   /api/v1/jobs
//  GET    /api/v1/jobs/:id
//  DELETE /api/v1/jobs/:id

import { type FastifyInstance } from 'fastify'
import { inject, injectable, singleton } from 'tsyringe'
import JobController from './JobController'

@injectable()
@singleton()
class RouteController {
  public constructor (
    // Inject more controllers here as needed
    @inject('IJobController') private readonly jobController: JobController
  ) {
    this.jobController = jobController
  }

  async setupRoutes (server: FastifyInstance): Promise<void> {
    await this.jobController.setupRoutes(server, '/api/v1/jobs')
  }
}

export {
  RouteController
}
