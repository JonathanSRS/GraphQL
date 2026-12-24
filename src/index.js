import { ApolloServer} from "apollo-server";
import { ApolloServerPluginLandingPageGraphQLPlayground } from "apollo-server-core";
import { resolvers, typeDefs } from "./graphql/index";
import { context } from "./graphql/context/Context";
import { PostApi } from "./graphql/schema/post/DataSources";
import { UsersApi } from "./graphql/schema/user/DataSources";
import { LoginApi } from "./graphql/schema/login/DataSources";
import { CommentSQlDataSource } from "./graphql/schema/comment/DataSources";
import { knex } from "../src/knex/index";

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context,
  dataSources: () =>{
    return {
        PostApi: new PostApi(),
        UsersApi: new UsersApi(),
        LoginApi: new LoginApi(),
        CommentDb: new CommentSQlDataSource(knex),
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
