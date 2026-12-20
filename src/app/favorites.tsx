import { Stack } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import DestinationGrid from '@/components/DestinationGrid';
import ModalSelected from '@/components/ModalSelected';
import { winterDestinations } from '@/database/destinations';
import { texts } from '@/database/texts';
import { useFavorites } from '@/hooks/useFavorites';
import { colors, fonts, spacing } from '@/theme';
import type { Destination } from '@/types/destination';

export default function Favorites() {
  const { favorites } = useFavorites();
  const [selected, setSelected] = useState<Destination | null>(null);

  const destinations = useMemo(
    () => winterDestinations.filter((d) => favorites.includes(d.id)),
    [favorites],
  );

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: texts.en.favorites,
          headerBackTitle: texts.en.back,
          headerTintColor: colors.primary,
          headerTitleStyle: { fontFamily: fonts.serif, color: colors.text },
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.background },
        }}
      />
      <DestinationGrid
        destinations={destinations}
        onSelect={setSelected}
        emptyText={texts.en.noFavorites}
      />
      <ModalSelected
        selectedDestination={selected}
        onClose={() => setSelected(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
});
