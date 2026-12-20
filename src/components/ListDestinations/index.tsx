import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions } from 'react-native';
import DestinationCard, { cardSize } from '@/components/DestinationCard';
import ModalSelected from '@/components/ModalSelected';
import { winterDestinations } from '@/database/destinations';
import { useFavorites } from '@/hooks/useFavorites';
import { spacing } from '@/theme';
import type { Destination } from '@/types/destination';
import { filterByCategory } from '@/utils/destination';

interface Props {
  selectedCategory: string;
  destinations?: Destination[];
}

export default function ListDestinations({
  selectedCategory,
  destinations = winterDestinations,
}: Props) {
  const [selected, setSelected] = useState<Destination | null>(null);
  const { isFavorite, toggleFavorite } = useFavorites(destinations);
  const listRef = useRef<FlatList<Destination>>(null);
  const window = useWindowDimensions();
  const { width } = cardSize(window);
  const itemLength = width + spacing.lg;

  const visible = useMemo(
    () => filterByCategory(destinations, selectedCategory),
    [destinations, selectedCategory],
  );

  // Back to the first card when the category changes, without remounting
  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [selectedCategory]);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: itemLength,
      offset: itemLength * index,
      index,
    }),
    [itemLength],
  );

  return (
    <>
      <FlatList
        ref={listRef}
        data={visible}
        keyExtractor={(item) => String(item.id)}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        snapToInterval={itemLength}
        decelerationRate="fast"
        getItemLayout={getItemLayout}
        initialNumToRender={3}
        windowSize={5}
        renderItem={({ item }) => (
          <DestinationCard
            destination={item}
            isFavorite={isFavorite(item.id)}
            onPress={setSelected}
            onToggleFavorite={toggleFavorite}
          />
        )}
      />
      <ModalSelected
        selectedDestination={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.lg,
  },
});
