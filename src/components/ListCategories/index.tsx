import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { winterDestinations } from '@/database/destinations';
import { colors } from '@/theme';

// The destination list is static, so the categories are computed once
const categories = [
  'All',
  ...new Set(
    winterDestinations.flatMap((destination) => destination.categories),
  ),
];

interface Props {
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
}

export default function ListCategories({
  selectedCategory,
  setSelectedCategory,
}: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.containerScroll}
    >
      {categories.map((category, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => setSelectedCategory(category)}
          style={[
            styles.button,
            selectedCategory === category && styles.selectedButton,
          ]}
        >
          <Text
            style={[
              styles.categoryText,
              selectedCategory === category && styles.selectedText,
            ]}
          >
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  containerScroll: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    padding: 15,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  selectedButton: {},
  categoryText: {
    color: colors.shadow,
  },
  selectedText: {
    color: colors.backgroundDark,
    fontWeight: 900,
  },
});
