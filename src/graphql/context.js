import { makePostDataLoader } from "./post/dataLoaders";
import { makeUserDataLoader } from "./user/dataLoaders";
import { getUsers } from "./user/utils/utils";
import { getPosts } from "./post/utils/utils";
import jwt from "jsonwebtoken";
import { UsersApi } from "./user/dataSouces";

const url = process.env.API_URL
const authorizeUser = async (req) => {
  const { headers } = req;
  const { authorization } = headers;

  try {
    const [_bearer, token] = authorization.split(' ');
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

    const usersApi = new UsersApi();
    usersApi.initialize({});
    const foundUser = await usersApi.getUser(userId);
    if(foundUser.token !== token) return '';

    return userId;
  } catch (e) {
    return 'Invalid Token';
  }

}
export const context = async ({ req }) =>{
  const loggerUserId = await authorizeUser(req);
  return {
    userDataLoader: makeUserDataLoader(getUsers(fetch)),
    postDataLoader: makePostDataLoader(getPosts(fetch)),
    getUsers: getUsers(fetch),
    getPosts: getPosts(fetch),
    loggerUserId,
  };
};
