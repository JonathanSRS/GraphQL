import { makePostDataLoader } from "./post/dataLoaders";
import { makeUserDataLoader } from "./user/dataLoaders";
import { getUsers } from "./user/utils/utils";
import { getPosts } from "./post/utils/utils";

const url = process.env.API_URL

export const context = () =>{
  return {
    userDataLoader: makeUserDataLoader(getUsers(fetch)),
    postDataLoader: makePostDataLoader(getPosts(fetch)),
    getUsers: getUsers(fetch),
    getPosts: getPosts(fetch),
  };
};
