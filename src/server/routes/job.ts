import { type FastifyInstance } from 'fastify'

interface IJobRequestParams {
  id: string
}

// Prefixed with /api/v1/jobs
async function jobRoutes (server: FastifyInstance) {
  server.get<{ Params: IJobRequestParams }>('/:id', async (request, reply) => {
    const { params } = request
    return await reply.status(200).send({ hello: params.id })
  })

  server.post<{ Body: { something: string } }>('/', async (request, reply) => {
    const { something } = request.body

    return { something }
  })
}

export default jobRoutes
