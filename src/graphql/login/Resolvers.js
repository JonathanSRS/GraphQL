export const login = async(_, { data }, { dataSources }) =>{
  const { userName, password } = data
  return dataSources.LoginApi.login(userName, password)
}

export const loginResolvers = {
  Mutation: { login },
};
