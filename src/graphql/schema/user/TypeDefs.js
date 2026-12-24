import { gql } from "apollo-server";

export const userTypeDefs = gql`
  extend type Query{
    user(id: ID!): User!
    users: [User!]!
  }

  extend type Mutation {
    createUser(data: createdUserInput!): User!
    updateUser(userId: ID! data: UpdateUserInput!): User!
    deleteUser(userId: ID!): Boolean!
  }

  type User{
    id: ID!
    firstName: String!
    lastName: String!
    userName: String!
    indexRef: Int!
    createdAt: String!
    posts: [Post!]!
  }

  input createdUserInput{
    firstName: String!
    lastName: String!
    userName: String!
    password: String!
  }

  input UpdateUserInput{
    firstName: String
    lastName: String
    userName: String
    password: String
  }
`;
