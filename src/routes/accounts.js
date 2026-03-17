import { deleteAccount } from '../services/accountsService.js';

async function routes(fastify, options) {
  fastify.delete('/:id', async (request, reply) => {
    const { id } = request.params;
    try {
      await deleteAccount(id);
      reply.code(204).send();
    } catch (error) {
      reply.code(500).send({ error: 'An error occurred while deleting the account.' });
    }
  });
}

export default routes;
