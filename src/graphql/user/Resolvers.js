import { AuthenticationError } from "apollo-server";

const user = async (_,{ id }, { dataSources }) => {
  const user = await dataSources.UsersApi.getUser(id);
  return user;
};

const users = async (_,__, { dataSources }) => {
  const users = await dataSources.UsersApi.getUsers();
  return users;
};

const posts = ({ id }, _, { postDataLoader }) =>{
  return postDataLoader.load(id);
};

const createUser = async(_, { data }, { dataSources }) => {
  return dataSources.UsersApi.createUser(data);
};

const updateUser = async(_, { userId, data }, { dataSources, loggerUserId }) => {

  if(!loggerUserId) throw new AuthenticationError("You have to log in")
  if(userId !== loggerUserId) throw new AuthenticationError("You cannot update this user.")

  return dataSources.UsersApi.updateUser(userId, data);
};

const deleteUser = async(_, { userId }, { dataSources }) => {
  return dataSources.UsersApi.deleteUser(userId)
}

export const userResolvers = {
  Query: {
    user,
    users
  },
  User: {posts},
  Mutation: { createUser, updateUser, deleteUser }
};
