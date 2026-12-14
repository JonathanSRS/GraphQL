import { gql } from "apollo-server";
import { userTypeDefs } from "./user/TypeDefs";
import { userResolvers } from "./user/Resolvers";
import { scalarTypeResolver } from "./scalarType/REsolver";
import { scalarTypeDefs } from "./scalarType/TypeDefs";

const rootTypeDefs = gql`
  type Query{
    _empty: Boolean
  }
`;

const rootResolvers = {
  Query:{
    _empty: () => true
  }
};

export const typeDefs = [rootTypeDefs, userTypeDefs, scalarTypeDefs];
export const resolvers = [rootResolvers, userResolvers, scalarTypeResolver];
