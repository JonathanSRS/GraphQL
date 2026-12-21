import { makePostDataLoader } from "./post/dataloaders";
import { makeUserDataLoader } from "./user/dataloaders";
import { getUsers } from "./user/utils";
import { getPosts } from "./post/utils";

const url = process.env.API_URL

export const context = () =>{
  return {
    userDataLoader: makeUserDataLoader(getUsers(fetch)),
    postDataLoader: makePostDataLoader(getPosts(fetch)),
    getUsers: getUsers(fetch),
    getPosts: getPosts(fetch),
  };
};
