import { Pages } from '@/utils/pages';
import { URLs } from '@/utils/urls';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, fontSizes } from '@/theme';

interface Props {
  text: string;
}

export const heightHeader = 50;

export default function HeaderTabs({ text }: Props) {
  const insets = useSafeAreaInsets();
  const handleProfile = () => Pages.profile();

  return (
    <View style={[styles.header, { top: insets.top }]}>
      <Text style={styles.text}>{text}</Text>
      <Pressable style={styles.boxImage} onPress={handleProfile}>
        <Image
          style={styles.image}
          source={{
            uri: URLs.headerTabs,
          }}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    height: heightHeader,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: fonts.serif,
    color: colors.text,
    fontSize: fontSizes.display,
  },
  boxImage: {
    position: 'absolute',
    right: 15,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
  },
  image: {
    width: 46,
    aspectRatio: 1,
    borderRadius: '100%',
  },
});
