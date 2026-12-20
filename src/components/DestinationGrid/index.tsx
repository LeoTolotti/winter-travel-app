import { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import CardLocations from '@/components/CardLocations';
import { colors, fontSizes, spacing } from '@/theme';
import type { Destination } from '@/types/destination';

interface Props {
  destinations: Destination[];
  onSelect: (destination: Destination) => void;
  emptyText: string;
  /** Extra space at the end, e.g. for the floating tab bar */
  bottomInset?: number;
}

const COLUMNS = 2;

/** Two-column grid of destination cards, used by Search and Favorites */
export default function DestinationGrid({
  destinations,
  onSelect,
  emptyText,
  bottomInset = spacing.xxl,
}: Props) {
  // An odd last card would stretch across both columns; a spacer keeps it half width
  const items = useMemo<(Destination | null)[]>(
    () =>
      destinations.length % COLUMNS === 0
        ? destinations
        : [...destinations, null],
    [destinations],
  );

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => (item ? String(item.id) : 'spacer')}
      numColumns={COLUMNS}
      columnWrapperStyle={styles.row}
      contentContainerStyle={[styles.list, { paddingBottom: bottomInset }]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      initialNumToRender={6}
      renderItem={({ item }) =>
        item ? (
          <CardLocations destiny={item} openModal={onSelect} />
        ) : (
          <View style={styles.spacer} />
        )
      }
      ListEmptyComponent={<Text style={styles.empty}>{emptyText}</Text>}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.lg,
  },
  row: {
    gap: spacing.lg,
  },
  spacer: {
    flex: 1,
  },
  empty: {
    textAlign: 'center',
    marginTop: spacing.xxxl,
    color: colors.textMuted,
    fontSize: fontSizes.md,
  },
});
