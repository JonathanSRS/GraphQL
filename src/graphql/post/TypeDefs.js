import { gql } from "apollo-server";

export const postTypeDefs = gql`
  extend type Query{
    post(id: ID): PostResult!
    posts: [Post!]!
  }

  extend type Mutation{
    createPost(data: CreatePostInput!): Post!
  }

  union PostResult = PostNotFoundError | Post

  type PostNotFoundError{
    statusCode: Int!
    message: String!
  }

  type Post{
    id: ID!
    title: String
    body: String
    user: User!
    indexRef: Int
    createdAt: String
    unixTimestamp: String
  }

  input CreatePostInput{
    title: String!
    body: String!
    userId: String!
  }
`;
