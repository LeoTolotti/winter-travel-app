import { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CachedImage from '@/components/CachedImage';
import { colors, fontSizes, radius, spacing } from '@/theme';
import type { Destination } from '@/types/destination';

interface Props {
  destiny: Destination;
  openModal: (destiny: Destination) => void;
}

function CardLocations({ destiny, openModal }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.card}
      onPress={() => openModal(destiny)}
      accessibilityRole="button"
      accessibilityLabel={destiny.name}
    >
      <CachedImage
        uri={destiny.image}
        blurhash={destiny.blurhash}
        style={styles.image}
      />

      <View style={styles.overlay}>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.name}>
          {destiny.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default memo(CardLocations);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: colors.imagePlaceholder,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: spacing.xl,
    borderRadius: radius.sm,
    backgroundColor: colors.scrim,
  },
  name: {
    color: colors.textOnImage,
    fontSize: fontSizes.xs,
    fontWeight: '600',
    textShadowColor: colors.textShadow,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});
