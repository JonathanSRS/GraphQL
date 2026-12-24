import { checkIsLoggedIn } from "../login/utils/loginFunctions";

const createComment = async (_, { data }, { dataSources, loggerUserId }) => {
  checkIsLoggedIn(loggerUserId);
  const { postId, comment } = data;

  await dataSources.PostApi.getPost(postId);

  return dataSources.CommentDb.create({
    postId,
    comment,
    userId: loggerUserId,
  })
}

const user = async ({ user_id }, _, { dataSources}) => {
  const user = await dataSources.UsersApi.batchLoadById(user_id);
  return user;
}

export const commentResolvers = {
  Mutation: { createComment },
  Comment: { user },
}
