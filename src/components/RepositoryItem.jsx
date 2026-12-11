
import { View, StyleSheet } from 'react-native';
import Text from './Text';

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: 'white',
  },
  fullName: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  description: {
    marginTop: 5,
  },
  language: {
    marginTop: 8,
    color: 'white',
    backgroundColor: '#0366d6',
    padding: 5,
    alignSelf: 'flex-start',
    borderRadius: 4,
  },
  details: {
    marginTop: 8,
  },
});

const RepositoryItem = ({ repository }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.fullName}>
        {repository.fullName}
      </Text>

      <Text style={styles.description}>
        {repository.description}
      </Text>

      <Text style={styles.language}>
        {repository.language}
      </Text>

      <Text style={styles.details}>
        Stars: {repository.stargazersCount}
      </Text>

      <Text>
        Forks: {repository.forksCount}
      </Text>

      <Text>
        Reviews: {repository.reviewCount}
      </Text>

      <Text>
        Rating: {repository.ratingAverage}
      </Text>
    </View>
  );
};

export default RepositoryItem;
