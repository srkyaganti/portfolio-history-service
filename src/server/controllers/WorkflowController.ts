import {
  type FastifyInstance,
  type FastifyReply,
  type FastifyRequest
} from 'fastify'
import { WorkflowNames } from '../../enums/Workflow'
import { type IRoute } from '../../interfaces/IRoute'
import Workflows from '../../workflows'

class WorkflowController {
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

        return await reply.code(200).send({ jobId })
      }
    },
    {
      method: 'POST',
      url: '/test',
      schema: {},
      handler: async (request: FastifyRequest, reply: FastifyReply) => {
        const WorkflowManager = new Workflows()
        const response = await WorkflowManager.pushToQueue(
          WorkflowNames.TEST_WORKFLOW,
          ['hello world']
        )
        console.log({ response })
        return await reply.code(200).send()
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
