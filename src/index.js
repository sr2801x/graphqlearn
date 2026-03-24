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
 }
];

const server = new ApolloServer({
 typeDefs: `
 type Query {
 user: String
 getAllTodos: [Todo]
 }
 type Todo {
 id: ID!
 text: String!
 completed: Boolean!
 tags: [String!]!
 }
 `,
 resolvers: {
 Query: {
 user: () => "Hello all users",
 getAllTodos: () => TODOS,
 },
 },
});

const { url } = await startStandaloneServer(server);

console.log(`Server ready at ${url}`);