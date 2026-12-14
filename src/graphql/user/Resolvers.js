import fetch from 'node-fetch'

const user = () => {
  return {
    id: '1',
    username: 'Jonathan'
  };
};

const users = async () => {
  const users = await fetch('http://localhost:3000/users')
  return users.json()
};

export const userResolvers = {
  Query: {
    user,
    users
  },
};
