import CardLocations from '@/components/CardLocations';
import DescriptionTab from '@/components/DescriptionTab';
import { FocusAnimatedView } from '@/components/FocusAnimatedView';
import HeaderTabs from '@/components/HeaderTabs';
import ModalSelected from '@/components/ModalSelected';
import { winterDestinations } from '@/database/destinations';
import { texts } from '@/database/texts';
import type { Destination } from '@/types/destination';
import { searchDestinations } from '@/utils/destination';
import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  type TextInputInstance,
  View,
} from 'react-native';
import { colors, fontSizes, radius, spacing } from '@/theme';

export default function Search() {
  const [searchText, setSearchText] = useState('');
  const inputRef = useRef<TextInputInstance>(null);
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);

  // Focus the field each time the tab opens, after the screen transition
  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(() => inputRef.current?.focus(), 350);
      return () => clearTimeout(timer);
    }, []),
  );

  const filteredData = useMemo(
    () => searchDestinations(winterDestinations, searchText),
    [searchText],
  );

  return (
    <FocusAnimatedView style={styles.centered}>
      <>
        <View style={styles.container}>
          <HeaderTabs text={texts.en.discover} />
          <DescriptionTab>
            <View style={styles.content}>
              <TextInput
                ref={inputRef}
                placeholder={texts.en.searchPlaceholder}
                placeholderTextColor={colors.placeholder}
                style={styles.input}
                value={searchText}
                onChangeText={setSearchText}
                autoCorrect={false}
                returnKeyType="search"
              />
              <FlatList
                data={filteredData}
                keyExtractor={(item) => String(item.id)}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                initialNumToRender={6}
                renderItem={({ item }) => (
                  <CardLocations
                    destiny={item}
                    openModal={setSelectedDestination}
                  />
                )}
                ListEmptyComponent={
                  <Text style={styles.empty}>{texts.en.noResults}</Text>
                }
              />
            </View>
          </DescriptionTab>
        </View>

        <ModalSelected
          selectedDestination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
        />
      </>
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
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    width: '100%',
    marginTop: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  list: {
    gap: spacing.lg,
    // Room for the floating tab bar
    paddingBottom: 120,
  },
  row: {
    gap: spacing.lg,
  },
  input: {
    height: 44,
    borderColor: colors.placeholder,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    marginVertical: spacing.md,
    color: colors.textBody,
    fontSize: fontSizes.md,
  },
  empty: {
    textAlign: 'center',
    marginTop: spacing.xxxl,
    color: colors.textMuted,
    fontSize: fontSizes.md,
  },
});
