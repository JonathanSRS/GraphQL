import { checkIsLoggedIn } from "../login/utils/LoginFunctions";

const post = async (_, { id }, { dataSources }) =>{
  const post = await dataSources.PostApi.getPost(id);
  if(typeof post.id == 'undefined'){
    return{
      statusCode: 404,
      message: 'Post not found!',
    }
  }
  return post;
};

const posts = async (_, __, { dataSources, loggerUserId }) =>{
  checkIsLoggedIn(loggerUserId)
  const posts = await dataSources.PostApi.getPosts();
  return posts;
};

const user = async ({ userId }, _, { dataSources }) =>{
  return dataSources.UsersApi.batchLoadById(userId);
};

const createPost = async(_, { data }, { dataSources, loggerUserId }) => {
  checkIsLoggedIn(loggerUserId);
  data.userId = loggerUserId;
  return dataSources.PostApi.createPost(data)
}

const updatePost = async(_, {postId, data }, { dataSources, loggerUserId }) => {
  checkIsLoggedIn(loggerUserId)
  return dataSources.PostApi.updatePost(postId, data)
}

const deletePost = async(_, {postId}, { dataSources, loggerUserId }) => {
  checkIsLoggedIn(loggerUserId)
  return dataSources.PostApi.deletePost(postId)
}

const comments = async ({id: post_id }, _, { dataSources }) => {
  return dataSources.CommentDb.batchLoad(post_id)
}

export const postResolvers ={
  Query: { post, posts},
  Post: {
    unixTimestamp: ({createdAt}) =>{
      const timestamp = new Date(createdAt).getTime()/1000;
      return Math.floor(timestamp);
    },
    user,
    comments
  },
  PostResult: {
    __resolveType:(obj) => {
      if(typeof obj.statusCode !== 'undefined') return 'PostNotFoundError';
      if(typeof obj.id !== 'undefined') return 'Post';
      return null;
    },
  },
  Mutation: { createPost, updatePost, deletePost }
};
