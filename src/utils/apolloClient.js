
import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
} from '@apollo/client';

const apolloClient = new ApolloClient({
  link: createHttpLink({
    uri: 'http://192.168.1.4:4000/graphql',
  }),
  cache: new InMemoryCache(),
});

export default apolloClient;
