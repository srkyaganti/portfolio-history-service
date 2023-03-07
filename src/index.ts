import Fastify from "fastify";
import jobRoutes from "./server/routes/job";

const server = Fastify({
  logger: true,
});

server.get("/", async (request, reply) => {
  return { hello: "world" };
});

server.decorateReply("timestamp", Date.now().toLocaleString());

/**
 * Run the server!
 */
const start = async () => {
  try {
    await server.register(jobRoutes, { prefix: "/api/v1/jobs" });

    await server.listen({ port: 3000 });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};
start();

declare module "fastify" {
  interface FastifyReply {
    timestamp: string;
  }
}
