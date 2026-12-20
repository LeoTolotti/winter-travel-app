import DescriptionTab from '@/components/DescriptionTab';
import { FocusAnimatedView } from '@/components/FocusAnimatedView';
import HeaderTabs from '@/components/HeaderTabs';
import ListCategories from '@/components/ListCategories';
import ListDestinations from '@/components/ListDestinations';
import { texts } from '@/database/texts';
import { useState } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { colors, fontSizes } from '@/theme';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  return (
    <FocusAnimatedView style={styles.centered}>
      <View style={styles.container}>
        <HeaderTabs text={texts.en.discover} />
        <DescriptionTab>
          <ScrollView contentContainerStyle={styles.containerScroll}>
            <ListCategories
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
            <ListDestinations
              key={selectedCategory}
              selectedCategory={selectedCategory}
            />
          </ScrollView>
        </DescriptionTab>
      </View>
    </FocusAnimatedView>
  );
}

const styles = StyleSheet.create({
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  containerScroll: {
    marginTop: 10,
  },

  text: {
    fontSize: fontSizes.display,
    fontWeight: 'bold',
    color: colors.textStrong,
  },
});
