import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  useAnimatedValue,
  useWindowDimensions,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { winterDestinations } from '@/database/destinations';
import { URLs } from '@/utils/urls';
import { Pages } from '@/utils/pages';
import { texts } from '@/database/texts';
import { colors, fontSizes, fonts, radius, spacing } from '@/theme';

export default function Welcome() {
  const scaleAnim = useAnimatedValue(0.3);
  const window = useWindowDimensions();
  const imageRadius = Math.min(window.width, window.height) * 0.15;

  // Warm the disk cache with the first cards while the welcome screen is open
  useEffect(() => {
    Image.prefetch(
      winterDestinations.slice(0, 4).map((d) => d.image),
      'disk',
    );
  }, []);

  const handleHome = () => Pages.home();

  const onLoadEnd = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.boxImage,
          { borderRadius: imageRadius, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Image
          style={[styles.image, { borderRadius: imageRadius - 6 }]}
          source={{
            uri: URLs.index.img,
          }}
          onLoadEnd={onLoadEnd}
          contentFit="cover"
          cachePolicy="disk"
        />
      </Animated.View>

      <View style={styles.boxText}>
        <Text style={styles.title}>{texts.en.travelWinter}</Text>
        <Text style={styles.text}>{texts.en.enjoyTravelDescription}</Text>
        <Pressable
          style={styles.button}
          onPress={handleHome}
          accessibilityRole="button"
          accessibilityLabel={texts.en.go}
        >
          <Text style={styles.textButton}>{texts.en.go}</Text>
          <Ionicons
            name="arrow-forward-outline"
            size={30}
            color={colors.primarySoft}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  boxImage: {
    backgroundColor: colors.backgroundDark,
    width: '100%',
    height: '60%',
    position: 'relative',
  },

  image: {
    flex: 1,
    width: '100%',
  },
  boxText: {
    flex: 1,
    padding: spacing.xxxl,
    gap: spacing.xxxl,
  },
  title: {
    fontFamily: fonts.serif,
    color: colors.text,
    fontSize: fontSizes.display,
  },
  text: {
    fontFamily: fonts.serif,
    color: colors.text,
    fontSize: fontSizes.md,
    lineHeight: 24,
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignSelf: 'flex-start',
    borderRadius: radius.sm,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  textButton: {
    color: colors.textOnDark,
    fontSize: fontSizes.xl,
  },
});
