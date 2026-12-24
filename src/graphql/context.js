import { makePostDataLoader } from "./post/DataLoaders";
import { makeUserDataLoader } from "./user/DataLoaders";
import { getUsers } from "./user/utils/utils";
import { getPosts } from "./post/utils/utils";
import jwt from "jsonwebtoken";
import { UsersApi } from "./user/DataSources";

const url = process.env.API_URL

const verifyToken = async (token) => {
  try {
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

const authorizeUserWithBearerToken = async (req) => {
  const { headers } = req;
  const { authorization } = headers;

  try {
    const [_bearer, token] = authorization.split(' ');
    return await verifyToken(token)
  } catch (e) {
    return 'Invalid Token';
  }

}

export const context = async ({ req, res }) =>{
  let loggerUserId = await authorizeUserWithBearerToken(req);

  if(!loggerUserId) loggerUserId = '';

  return {
    userDataLoader: makeUserDataLoader(getUsers(fetch)),
    postDataLoader: makePostDataLoader(getPosts(fetch)),
    getUsers: getUsers(fetch),
    getPosts: getPosts(fetch),
    loggerUserId,
    res,
  };
};
