
import { ApolloProvider } from '@apollo/client/react';
import Main from './src/components/Main';
import apolloClient from './src/utils/apolloClient';

const App = () => {
  return (
    <ApolloProvider client={apolloClient}>
      <Main />
    </ApolloProvider>
  );
};

export default App;
