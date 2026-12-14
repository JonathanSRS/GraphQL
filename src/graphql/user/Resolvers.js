const user = () => {
  return {
    id: '1',
    username: 'Jonathan'
  };
};

const users = () => {
  return [
    {
      id: '1',
      username: 'Jonathan'
    },
    {
      id: '2',
      username: 'John'
    },
    {
      id: '3',
      username: 'Jon'
    }
  ];
};

export const userResolvers = {
  Query: {
    user,
    users
  },
};
