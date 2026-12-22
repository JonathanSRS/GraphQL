import { gql } from "apollo-server";
import { userTypeDefs } from "./user/TypeDefs";
import { userResolvers } from "./user/Resolvers";
import { scalarTypeResolver } from "./scalarType/REsolver";
import { scalarTypeDefs } from "./scalarType/TypeDefs";
import { postTypeDefs } from "./post/TypeDefs";
import { postResolvers } from "./post/Resolvers";
import { loginTypeDefs } from "./login/TypeDefs";
import { loginResolvers } from "./login/Resolvers";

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
