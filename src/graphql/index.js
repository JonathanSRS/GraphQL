import { gql } from "apollo-server";
import { userTypeDefs } from "./schema/user/TypeDefs";
import { userResolvers } from "./schema/user/Resolvers";
import { scalarTypeResolver } from "./schema/scalarType/Resolver";
import { scalarTypeDefs } from "./schema/scalarType/TypeDefs";
import { postTypeDefs } from "./schema/post/TypeDefs";
import { postResolvers } from "./schema/post/Resolvers";
import { loginTypeDefs } from "./schema/login/TypeDefs";
import { loginResolvers } from "./schema/login/Resolvers";

const rootTypeDefs = gql`
  type Query{
    _empty: Boolean
  }

  type Mutation{
    _empty: Boolean
  }
`;

const rootResolvers = {
  Query:{
    _empty: () => true
  },

  Mutation: {
    _empty: () => true
  }
};

export const typeDefs = [rootTypeDefs, userTypeDefs, postTypeDefs, scalarTypeDefs, loginTypeDefs];
export const resolvers = [rootResolvers, userResolvers, postResolvers, scalarTypeResolver, loginResolvers];
