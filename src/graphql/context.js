import { makeUserDataLoader } from "./user/dataloaders";
import { getUsers } from "./user/utils";

const url = process.env.API_URL

export const context = () =>{
  return {
    userDataLoader: makeUserDataLoader(getUsers(fetch)),
    getUsers: getUsers(fetch),
    getPosts: (path = '/') => fetch(`${url}/posts${path}`),
  };
};
