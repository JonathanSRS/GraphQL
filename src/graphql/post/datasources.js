import { RESTDataSource } from "apollo-datasource-rest";
import { createPostFn, deletePostFn, updatePostFn } from "./utils/postRepository";

export class PostApi extends RESTDataSource{
  constructor(){
    super();
    this.baseURL = `${process.env.API_URL}/posts`;
  }

  async getPosts(urlParams = {}){
    return this.get('', urlParams, {
      cacheOptions: { ttl: 60},
    })
  }

  async getPost(id){
    return this.get(id,'/', undefined, {
      cacheOptions: { ttl: 60},
    })
  }

  async createPost(postData){
    return createPostFn(postData, this)
  }

  async updatePost(postId, postData){
    return updatePostFn(postId, postData, this)
  }

  async deletePost(postId){
    return deletePostFn(postId, this)
  }
}
