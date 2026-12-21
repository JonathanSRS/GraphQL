const post = async (_, { id }, { getPosts }) =>{
  const response = await getPosts(`/${id}`);
  const post = await response.json();
  if(typeof post.id == 'undefined'){
    return{
      statusCode: 404,
      message: 'Post not found!',
    }
  }
  return post;
};

const posts = async (_, __, { getPosts }) =>{
  const posts = await getPosts();
  return posts.json();
};

const user = async ({ userId }, _, { userDataLoader }) =>{
  return userDataLoader.load(userId);
};

export const postResolvers ={
  Query: { post, posts},
  Post: {
    unixTimestamp: ({createdAt}) =>{
      const timestamp = new Date(createdAt).getTime()/1000;
      return Math.floor(timestamp);
    },
    user
  },
  PostResult: {
    __resolveType:(obj) => {
      if(typeof obj.statusCode !== 'undefined') return 'PostNotFoundError';
      if(typeof obj.id !== 'undefined') return 'Post';
      return null;
    },
  },
};
