import { gql } from "apollo-server";

export const scalarTypeDefs = gql`
  extend type Query{
    id: ID
    hello: String
    age: Int
    average: Float!
    married: Boolean
    arrayString: [String]!
  }
`;
