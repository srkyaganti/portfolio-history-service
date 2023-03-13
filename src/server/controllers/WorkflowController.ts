import { type FastifyInstance, type FastifyReply, type FastifyRequest } from 'fastify'
import { container, injectable, singleton } from 'tsyringe'
import { type IRoute } from '../../interfaces/IRoute'
import { type GetBalanceWorkflow } from '../../temporal/workflows/GetBalanceWorkflow'

// export interface ICreateJobPostRequest {
//   organisationId: string
//   accounts: Array<{ networkId: number, address: string }>
//   startDate: number
//   endDate: number
//   granularity: JobGranularityEnum
//   // id: string
//   status?: JobStatusEnum
// }

// interface IGetJobByIdRequest {
//   id: string
// }

@injectable()
@singleton()
class WorkflowController {
  // constructor (@inject('IWorkflowService') private readonly workflowService: WorkflowService) {
  //   this.workflowService = WorkflowService
  // }

  private readonly routes = [{
    method: 'POST',
    url: '/',
    schema: {},
    handler: async (request: FastifyRequest, reply: FastifyReply) => {
      const wfs = container.resolve<GetBalanceWorkflow>('IGetBalanceWorkflow')

      // TODO: Move this to Temporal Activity
      await wfs.executeJob('c4c819e7-be2f-4d89-b7f4-97126f3dc30b')

      // if (result !== null) {
      //   return await reply.code(200).send(result)
      // }
      return await reply.code(200).send({ message: 'No jobs found' })
    }
  }] as IRoute[]

  public async setupRoutes (server: FastifyInstance, prefix: string): Promise<void> {
    await server.register((_server, _, done) => {
      this.routes.forEach((route) => {
        _server.route({
          method: route.method,
          url: route.url,
          schema: route.schema,
          handler: route.handler
        })
      })

      done()
    }, { prefix })
  }
}

export default WorkflowController
