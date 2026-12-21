import { ApolloServer} from "apollo-server";
import { ApolloServerPluginLandingPageGraphQLPlayground } from "apollo-server-core";
import { resolvers, typeDefs } from "./graphql/schema";
import { context } from "./graphql/context";
import { PostApi } from "./graphql/post/datasources";

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context,
  dataSources: () =>{
    return {
        PostApi: new PostApi(),
    };
  },
  plugins: [ApolloServerPluginLandingPageGraphQLPlayground()],
});

server.listen(4003).then(({ url }) => {
  console.log(`Server listening on url ${url}`);
});
