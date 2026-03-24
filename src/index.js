import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

const TODOS = [
  {
    id: 1,
    completed: false,
    text: "Learn GraphQL",
    tags: ["graphql", "learning"]
  },
  {
    id: 2,
    text: "Build a GraphQL API",
    completed: false,
    tags: ["graphql", "api"]
  },
  {
    id: 3,
    text: "runninnngngngn",
    completed: true,
    tags: ["graphql", "run"]
  }
];

const users = [
  {
    id: 1,
    name: "snake",
    email: "snake@gmail.com",
    Todos: [TODOS[0]]
  },
  {
    id: 2,
    name: "mario",
    email: "mario@gmail.com",
    Todos: [TODOS[1], TODOS[2]]
  }
];

const server = new ApolloServer({
  typeDefs: `
    type Query {
      user: String
      getAllTodos: [Todo]
      getAllUsers: [User]
    }

    type Todo {
      id: ID!
      text: String!
      completed: Boolean!
      tags: [String!]!
    }

    type User {
      id: ID!
      name: String!
      email: String!
      Todos: [Todo]
    }
  `,
  resolvers: {
    Query: {
      user: () => "Hello all users",
      getAllTodos: () => TODOS,
      getAllUsers: () => users   
    }
  }
});

const { url } = await startStandaloneServer(server);

console.log(`🚀 Server ready at ${url}`);