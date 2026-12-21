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

export const userResolvers = {
  Query: {
    user,
    users
  },
  User: {posts}
};
