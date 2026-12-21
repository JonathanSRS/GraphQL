import { ApolloServer} from "apollo-server";
import { ApolloServerPluginLandingPageGraphQLPlayground } from "apollo-server-core";
import { resolvers, typeDefs } from "./graphql/schema";
import { context } from "./graphql/context";
import { PostApi } from "./graphql/post/dataSources";
import { UsersApi } from "./graphql/user/dataSouces";

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context,
  dataSources: () =>{
    return {
        PostApi: new PostApi(),
        UsersApi: new UsersApi(),
    };
  },
  plugins: [ApolloServerPluginLandingPageGraphQLPlayground()],
});

server.listen(4003).then(({ url }) => {
  console.log(`Server listening on url ${url}`);
});
