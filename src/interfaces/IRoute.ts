import {
  type FastifyReply,
  type FastifyRequest,
  type FastifySchema,
  type HTTPMethods
} from 'fastify'

interface IRoute {
  method: HTTPMethods
  url: string
  schema: FastifySchema
  handler: (request: FastifyRequest, reply: FastifyReply) => Promise<void>
}

export { type IRoute }
