import { createServer } from 'node:http';
import { createSchema, createYoga } from 'graphql-yoga';
import { resolvers } from './schema/resolvers.js';
import { typeDefs } from './schema/typeDefs.js';

const yoga = createYoga({
  schema: createSchema({
    typeDefs,
    resolvers,
  }),
  graphqlEndpoint: '/graphql',
  cors: {
    origin: ['http://localhost:5173'],
    credentials: false,
  },
});

const port = Number(process.env.PORT ?? 4000);

const server = createServer(yoga);

server.listen(port, () => {
  console.log(`GraphQL server is running at http://localhost:${port}/graphql`);
});
