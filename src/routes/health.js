export default async function (fastify, opts) {
  fastify.get('/alive', async (request, reply) => {
    reply.send('UP');
  });

  fastify.get('/ready', async (request, reply) => {
    // Add logic to check dependencies
    reply.send('UP');
  });
}
