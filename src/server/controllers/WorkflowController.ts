import {
  type FastifyInstance,
  type FastifyReply,
  type FastifyRequest
} from 'fastify'
import { container, injectable, singleton } from 'tsyringe'
import { type IRoute } from '../../interfaces/IRoute'
import { type GetBalanceWorkflow } from '../../workflows_/GetBalanceWorkflow'

// export interface ICreateJobPostRequest {
//   organisationId: string
//   accounts: Array<{ networkId: number, address: string }>
//   startDate: number
//   endDate: number
//   interval: JobIntervalEnum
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

  private readonly routes = [
    {
      method: 'POST',
      url: '/:jobId',
      schema: {},
      handler: async (
        request: FastifyRequest<{ Params: { jobId: string } }>,
        reply: FastifyReply
      ) => {
        const { jobId } = request.params
        const wfs = container.resolve<GetBalanceWorkflow>('IGetBalanceWorkflow')

        // TODO: Move this to Temporal Activity
        const response = await wfs.executeJob(jobId)

        return await reply.code(200).send(response)
      }
    }
  ] as IRoute[]

  public async setupRoutes(
    server: FastifyInstance,
    prefix: string
  ): Promise<void> {
    await server.register(
      (_server, _, done) => {
        this.routes.forEach((route) => {
          _server.route({
            method: route.method,
            url: route.url,
            schema: route.schema,
            handler: route.handler
          })
        })

        done()
      },
      { prefix }
    )
  }
}

export default WorkflowController
