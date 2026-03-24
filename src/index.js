import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';


const server = new ApolloServer({
  typeDefs:`
  type Query{
  user: String
  }
  `  ,
  resolvers: {
    Query: {
      user: () => 'hello all user'
    }
  }
});

const { url } = await startStandaloneServer(server);
console.log(`🚀 Server ready at ${url}`);