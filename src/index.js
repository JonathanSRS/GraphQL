import { ApolloServer, gql } from "apollo-server";
import { ApolloServerPluginLandingPageGraphQLPlayground } from "apollo-server-core";

const server = new ApolloServer({
  typeDefs: gql`
    type Query {
      id: ID
      hello: String
      age: Int
    }
  `,
  resolvers: {
    Query: {
      id: ()=> "1asd987-1",
      hello: () => "Olá mundo",
      age: () => 30,
    },
  },
  plugins: [ApolloServerPluginLandingPageGraphQLPlayground()],
});

server.listen(4003).then(({ url }) => {
  console.log(`Server listening on url ${url}`);
});
