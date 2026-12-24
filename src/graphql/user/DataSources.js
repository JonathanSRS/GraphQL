import { RESTDataSource } from 'apollo-datasource-rest';
import { createUserFn, updateUserFn, deleteUserFn } from './utils/UserRepository';

export class UsersApi extends RESTDataSource {
  constructor() {
    super();
    this.baseURL = process.env.API_URL + '/users';
  }

  async getUsers(urlParams = {}) {
    return this.get('', urlParams, {
      cacheOptions: { ttl: 0 },
    });
  }

  async getUser(id) {
    return this.get(id, '/', undefined, {
      cacheOptions: { ttl: 0 },
    });
  }

  async createUser(data){
    return createUserFn(data, this);
  }

  async updateUser(userId, data){
    return updateUserFn(userId, data, this);
  }

  async deleteUser(userId){
    return deleteUserFn(userId, this);
  }
}
