import { knex } from '../index.js';
import db from '../../../db.json' with { type: 'json' };
import { dateIsoToMysql } from './dateIsoToMysql.js';

const { comments } = db;

const commentsForDb = comments.map((comment) => {
  return {
    comment: comment.comment,
    user_id: comment.userId,
    post_id: comment.postId,
    created_at: dateIsoToMysql(comment.createdAt),
  };
});

// Executar apenas uma vez
// knex('comments')
//   .insert(commentsForDb)
//   .then((r) => {
//     console.log(r);
//   })
//   .catch((e) => {
//     console.log(e);
//   })
//   .finally(() => {
//     knex.destroy();
//   });
