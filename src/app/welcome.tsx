import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  Animated,
  Dimensions,
  useAnimatedValue,
} from 'react-native';
import { Colors } from '@/utils/colors';
import Ionicons from '@expo/vector-icons/Ionicons';
import { URLs } from '@/utils/urls';
import { Pages } from '@/utils/pages';
import { texts } from '@/database/texts';

const { width, height } = Dimensions.get('window');
const borderRadiusTop = Math.min(width, height) * 0.15;

export default function Welcome() {
  const scaleAnim = useAnimatedValue(0.3);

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
        style={[styles.boxImage, { transform: [{ scale: scaleAnim }] }]}
      >
        <Image
          style={styles.image}
          source={{
            uri: URLs.index.img,
          }}
          onLoadEnd={onLoadEnd}
          resizeMode="cover"
        />
      </Animated.View>

      <View style={styles.boxText}>
        <Text style={styles.title}>{texts.en.travelWinter}</Text>
        <Text style={styles.text}>{texts.en.enjoyTravelDescription}</Text>
        <Pressable style={styles.button} onPress={handleHome}>
          <Text style={styles.textButton}>{texts.en.go}</Text>
          <Ionicons name="arrow-forward-outline" size={30} color="#9abce0" />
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
    backgroundColor: Colors.background,
    width: '100%',
    height: '60%',
    borderRadius: borderRadiusTop,
    position: 'relative',
  },

  image: {
    flex: 1,
    width: '100%',
    borderRadius: borderRadiusTop - 6,
  },
  boxText: {
    flex: 1,
    padding: 36,
    gap: 32,
  },
  title: {
    fontFamily: 'Merriweather',
    color: Colors.shadow,
    fontSize: 32,
  },
  text: {
    fontFamily: 'Merriweather',
    color: Colors.shadow,
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    backgroundColor: Colors.buttonSecondary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignSelf: 'flex-start',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  textButton: {
    color: Colors.snow,
    fontSize: 20,
  },
});
