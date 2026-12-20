import { FlatList, StyleSheet, Text } from 'react-native';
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

/** Two-column grid of destination cards, used by Search and Favorites */
export default function DestinationGrid({
  destinations,
  onSelect,
  emptyText,
  bottomInset = spacing.xxl,
}: Props) {
  return (
    <FlatList
      data={destinations}
      keyExtractor={(item) => String(item.id)}
      numColumns={2}
      columnWrapperStyle={styles.row}
      contentContainerStyle={[styles.list, { paddingBottom: bottomInset }]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      initialNumToRender={6}
      renderItem={({ item }) => (
        <CardLocations destiny={item} openModal={onSelect} />
      )}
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
  empty: {
    textAlign: 'center',
    marginTop: spacing.xxxl,
    color: colors.textMuted,
    fontSize: fontSizes.md,
  },
});
