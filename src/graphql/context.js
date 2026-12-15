const url = 'http://localhost:3000'

export const context = () =>{
  return {
    getUsers: (path = '/') => fetch(`${url}/users${path}`),
    getPosts: (path = '/') => fetch(`${url}/posts${path}`),
  };
};
