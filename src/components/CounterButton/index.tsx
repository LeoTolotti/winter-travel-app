import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, fontSizes, radius } from '@/theme';

interface Props {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
  min?: number;
  /** Used for screen readers, e.g. "Travelers" */
  label?: string;
}

export default function CounterButton({
  count,
  setCount,
  min = 0,
  label = 'Quantity',
}: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, count <= min && styles.disabled]}
        onPress={() => setCount((value) => Math.max(min, value - 1))}
        disabled={count <= min}
        activeOpacity={0.3}
        accessibilityRole="button"
        accessibilityLabel={`Decrease ${label.toLowerCase()}`}
      >
        <Text style={styles.symbol}>-</Text>
      </TouchableOpacity>

      <View style={styles.countBox}>
        <Text style={styles.count} accessibilityLabel={`${label}: ${count}`}>
          {count}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setCount((value) => value + 1)}
        activeOpacity={0.3}
        accessibilityRole="button"
        accessibilityLabel={`Increase ${label.toLowerCase()}`}
      >
        <Text style={styles.symbol}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    position: 'relative',
    gap: 40,
  },
  button: {
    width: 40,
    height: 50,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  disabled: {
    opacity: 0.4,
  },
  symbol: {
    fontSize: fontSizes.xl,
    fontWeight: 'bold',
    color: colors.textOnDark,
  },
  countBox: {
    position: 'absolute',
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: 50,
    zIndex: 1,
  },
  count: {
    fontSize: fontSizes.lg,
    fontWeight: '600',
    textAlign: 'center',
  },
});
