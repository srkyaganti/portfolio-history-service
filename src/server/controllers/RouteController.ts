// list of all possible routes:
//  GET    /api/v1/jobs
//  POST   /api/v1/jobs
//  GET    /api/v1/jobs/:id
//  DELETE /api/v1/jobs/:id

import { type FastifyInstance } from 'fastify'
import JobController from './JobController'
import WorkflowController from './WorkflowController'

class RouteController {
  private readonly jobController: JobController
  private readonly workflowController: WorkflowController
  public constructor() {
    this.jobController = new JobController()
    this.workflowController = new WorkflowController()
  }

  async setupRoutes(server: FastifyInstance): Promise<void> {
    await this.jobController.setupRoutes(server, '/api/v1/jobs')
    await this.workflowController.setupRoutes(server, '/api/v1/workflows')
  }
}

export { RouteController }
