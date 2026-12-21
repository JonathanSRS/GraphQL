import { RESTDataSource } from 'apollo-datasource-rest';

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
}
