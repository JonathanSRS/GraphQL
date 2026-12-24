import { ApolloServer} from "apollo-server";
import { ApolloServerPluginLandingPageGraphQLPlayground } from "apollo-server-core";
import { resolvers, typeDefs } from "./graphql/index";
import { context } from "./graphql/context/Context";
import { PostApi } from "./graphql/schema/post/DataSources";
import { UsersApi } from "./graphql/schema/user/DataSources";
import { LoginApi } from "./graphql/schema/login/DataSources";

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context,
  dataSources: () =>{
    return {
        PostApi: new PostApi(),
        UsersApi: new UsersApi(),
        LoginApi: new LoginApi(),
    };
  },
  plugins: [ApolloServerPluginLandingPageGraphQLPlayground({
      settings: {
        "schema.polling.enable": false,
      },
    }),],
});

server.listen(4003).then(({ url }) => {
  console.log(`Server listening on url ${url}`);
});
