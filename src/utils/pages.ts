import { router } from 'expo-router';

export const Pages = {
  // Entering and leaving the app replace the current screen, so the back
  // gesture cannot return to the tabs after logout or to the welcome screen
  index: () => router.replace('/'),
  welcome: () => router.navigate('/welcome'),
  home: () => router.replace('/(tabs)/home'),
  profile: () => router.navigate('/(tabs)/profile'),
  calendar: () => router.navigate('/(tabs)/calendar'),
  search: () => router.navigate('/(tabs)/search'),
  favorites: () => router.push('/favorites'),
};
