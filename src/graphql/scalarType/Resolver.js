

export const scalarTypeResolver = {
    Query: {
      id: () => "1asd987-1",
      hello: () => "Olá mundo",
      age: () => 30,
      average: () => 50.55,
      married: () => false,
      arrayString: () => [null]
    },
};
