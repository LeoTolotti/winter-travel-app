import { Merriweather_400Regular } from '@expo-google-fonts/merriweather';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { FavoritesProvider } from '@/hooks/useFavorites';
import { fonts } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function Layout() {
  // Only the regular weight is used; the key is the fontFamily name in styles
  const [fontsLoaded, fontError] = useFonts({
    [fonts.serif]: Merriweather_400Regular,
  });
  const ready = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <FavoritesProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </FavoritesProvider>
  );
}
