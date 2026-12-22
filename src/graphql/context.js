import { makePostDataLoader } from "./post/dataLoaders";
import { makeUserDataLoader } from "./user/dataLoaders";
import { getUsers } from "./user/utils/utils";
import { getPosts } from "./post/utils/utils";
import jwt from "jsonwebtoken";

const url = process.env.API_URL
const authorizeUser = (req) => {
  const { headers } = req;
  const { authorization } = headers;

  try {
    const [_bearer, token] = authorization.split(' ');
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);
    return userId;
  } catch (e) {
    return 'Invalid Token';
  }

}
export const context = ({ req }) =>{
  const loggerUserId = authorizeUser(req);
  return {
    userDataLoader: makeUserDataLoader(getUsers(fetch)),
    postDataLoader: makePostDataLoader(getPosts(fetch)),
    getUsers: getUsers(fetch),
    getPosts: getPosts(fetch),
    loggerUserId,
  };
};
