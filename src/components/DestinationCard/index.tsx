import Ionicons from '@expo/vector-icons/Ionicons';
import { memo } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import CachedImage from '@/components/CachedImage';
import StarRating from '@/components/StarRating';
import { colors, fontSizes, radius, spacing } from '@/theme';
import type { Destination } from '@/types/destination';

/** Card size for a window; ListDestinations uses it to lay out and snap */
export function cardSize(window: { width: number; height: number }) {
  return { width: window.width * 0.9, height: window.height * 0.65 };
}

interface Props {
  destination: Destination;
  isFavorite: boolean;
  onPress: (destination: Destination) => void;
  onToggleFavorite: (id: number) => void;
}

function DestinationCard({
  destination,
  isFavorite,
  onPress,
  onToggleFavorite,
}: Props) {
  const size = cardSize(useWindowDimensions());

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.card, size]}
      onPress={() => onPress(destination)}
    >
      <CachedImage
        uri={destination.image}
        blurhash={destination.blurhash}
        style={styles.image}
      />
      <View style={styles.overlay}>
        <View>
          <Text style={styles.name}>{destination.name}</Text>
          <StarRating rating={destination.rating} />
        </View>
        <TouchableOpacity
          onPress={() => onToggleFavorite(destination.id)}
          style={styles.favorite}
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite
              ? `Remove ${destination.name} from favorites`
              : `Add ${destination.name} to favorites`
          }
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={colors.textOnImage}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

// Re-renders only when its own destination or favorite state changes
export default memo(DestinationCard);

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.imagePlaceholder,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: spacing.xl,
    borderRadius: radius.md,
    backgroundColor: colors.scrim,
  },
  name: {
    color: colors.textOnImage,
    fontSize: fontSizes.lg,
    fontWeight: '600',
    textShadowColor: colors.textShadow,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  favorite: {
    padding: spacing.sm,
  },
});
