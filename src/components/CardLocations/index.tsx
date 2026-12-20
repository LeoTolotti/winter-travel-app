import type { Destination } from '@/types/destination';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, Image, View } from 'react-native';
import { colors, fontSizes } from '@/theme';

interface Props {
  destiny: Destination;
  openModal: (destiny: Destination) => void;
}

export default function CardLocations({ destiny, openModal }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.card}
      onPress={() => openModal(destiny)}
    >
      <Image
        style={styles.image}
        source={{ uri: destiny.image }}
        resizeMode="cover"
      />

      <View style={styles.overlay}>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.name}>
          {destiny.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: colors.imagePlaceholder,
    borderRadius: 8,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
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
    padding: 20,
    borderRadius: 8,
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
