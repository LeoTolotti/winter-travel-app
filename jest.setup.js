// Icons load fonts asynchronously, which only adds noise in tests
jest.mock('@expo/vector-icons', () => {
  const { Text } = require('react-native');
  const Ionicons = ({ name }) => <Text>{name}</Text>;
  return { Ionicons };
});
jest.mock('@expo/vector-icons/Ionicons', () => {
  const { Text } = require('react-native');
  const Ionicons = ({ name }) => <Text>{name}</Text>;
  return Ionicons;
});

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
