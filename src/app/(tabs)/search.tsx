import CardLocations from '@/components/CardLocations';
import DescriptionTab from '@/components/DescriptionTab';
import { FocusAnimatedView } from '@/components/FocusAnimatedView';
import HeaderTabs from '@/components/HeaderTabs';
import ModalSelected from '@/components/ModalSelected';
import { winterDestinations } from '@/database/destinations';
import { texts } from '@/database/texts';
import type { Destination } from '@/types/destination';
import { searchDestinations } from '@/utils/destination';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TextInput,
  type TextInputInstance,
  Dimensions,
} from 'react-native';
import { colors, fontSizes } from '@/theme';
const { width: screenWidth } = Dimensions.get('window');

export default function Search() {
  const [searchText, setSearchText] = useState('');
  const inputRef = useRef<TextInputInstance>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filteredData = useMemo(
    () => searchDestinations(winterDestinations, searchText),
    [searchText],
  );

  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);

  return (
    <FocusAnimatedView style={styles.centered}>
      <>
        <View style={styles.container}>
          <HeaderTabs text={texts.en.discover} />
          <DescriptionTab>
            <View style={styles.content}>
              <TextInput
                placeholder={texts.en.searchPlaceholder}
                style={styles.input}
                value={searchText}
                onChangeText={setSearchText}
              />
              <ScrollView
                contentContainerStyle={styles.containerScroll}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {filteredData.map((item) => (
                  <CardLocations
                    destiny={item}
                    openModal={setSelectedDestination}
                    key={item.id}
                  />
                ))}
              </ScrollView>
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
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  content: {
    marginTop: 10,
    width: screenWidth,
    padding: 15,
  },
  containerScroll: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 200,
  },

  text: {
    fontSize: fontSizes.display,
    fontWeight: 'bold',
    color: colors.textStrong,
  },
  input: {
    height: 40,
    borderColor: colors.placeholder,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginVertical: 12,
  },
});
