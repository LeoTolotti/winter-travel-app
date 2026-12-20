import React, { useCallback } from 'react';
import {
  Animated,
  StyleSheet,
  useAnimatedValue,
  ViewStyle,
} from 'react-native';
import { useFocusEffect } from 'expo-router';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const FocusAnimatedView: React.FC<Props> = ({ children, style }) => {
  const scaleAnim = useAnimatedValue(0.8);
  const opacityAnim = useAnimatedValue(0);

  const animateIn = useCallback(() => {
    scaleAnim.setValue(0.8);
    opacityAnim.setValue(0);

    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        friction: 5,
        tension: 80,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  // Replays the entrance animation every time the screen gains focus
  useFocusEffect(animateIn);

  return (
    <Animated.View
      style={[
        styles.container,
        style,
        {
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim,
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
