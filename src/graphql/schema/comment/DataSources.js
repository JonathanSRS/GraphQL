import { ValidationError } from "apollo-server";
import { SQLDatasource } from "../../datasources/SqlDataSources";

const commentReducer = (comment) => {
  return {
    id: comment.id,
    comment: comment.comment,
    user_id: comment.user_id,
    createdAt: new Date(comment.created_at).toISOString(),
  };
};

export class CommentSQlDataSource extends SQLDatasource {
  async getById(id){
    const query = this.db('comments').where('id', '=', id);
    const comment = await query;
    return comment.map((comment) => commentReducer(comment));
  }

   async getByPostId(post_id) {
    const query = this.db(this.tableName).where({ post_id });
    const comments = await query;
    return comments.map((comment) => commentReducer(comment));
  }

  async create({ userId, postId, comment }){
    const partialComment = {
      user_id: userId,
      post_id: postId,
      comment,
    };
    const exists = await this.db('comments').where(partialComment);
    if(exists.length > 0) throw new ValidationError('Comment already created');

    const created = await this.db('comments').insert(partialComment);

    return {
      id: created[0],
      createAt: new Date().toISOString(),
      ...partialComment,
    }
  }

  async batchLoaderCallback(post_ids){
    const query = this.db('comments').whereIn('post_id', post_ids)
    const comments = await query;
    const filteredComments = post_ids.map((post_id) => {
      return comments.filter(
        (comment) => String(comment.post_id) === String(post_id)
      )
      .map((comment) => commentReducer(comment));
    });
    return filteredComments;
  }
}
