import { FocusAnimatedView } from '@/components/FocusAnimatedView';
import {
  Alert,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { URLs } from '@/utils/urls';
import { Pages } from '@/utils/pages';
import { useState } from 'react';
import { texts } from '@/database/texts';
import { colors, fontSizes, radius, spacing } from '@/theme';

export default function Profile() {
  const showComingSoon = () =>
    Alert.alert(texts.en.comingSoonTitle, texts.en.comingSoonMessage);

  const handleExit = () =>
    Alert.alert(texts.en.logoutTitle, texts.en.logoutMessage, [
      { text: texts.en.cancel, style: 'cancel' },
      {
        text: texts.en.logout,
        style: 'destructive',
        onPress: () => Pages.index(),
      },
    ]);
  const [user] = useState({
    name: 'Isabela Martins',
    email: 'isabela.martins@email.com',
  });

  return (
    <FocusAnimatedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: URLs.headerTabs }} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.option}
            onPress={Pages.favorites}
            accessibilityRole="button"
            accessibilityLabel={texts.en.favorites}
          >
            <Ionicons name="heart-outline" size={22} color={colors.textBody} />
            <Text style={styles.optionText}>{texts.en.favorites}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.option}
            onPress={showComingSoon}
            accessibilityRole="button"
            accessibilityLabel={texts.en.travelHistory}
          >
            <Ionicons name="time-outline" size={22} color={colors.textBody} />
            <Text style={styles.optionText}>{texts.en.travelHistory}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.option}
            onPress={showComingSoon}
            accessibilityRole="button"
            accessibilityLabel={texts.en.settings}
          >
            <Ionicons
              name="settings-outline"
              size={22}
              color={colors.textBody}
            />
            <Text style={styles.optionText}>{texts.en.settings}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.option}
            onPress={handleExit}
            accessibilityRole="button"
            accessibilityLabel={texts.en.logout}
          >
            <Ionicons name="log-out-outline" size={22} color={colors.danger} />
            <Text style={[styles.optionText, { color: colors.danger }]}>
              {texts.en.logout}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </FocusAnimatedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: spacing.md,
  },
  name: {
    fontSize: fontSizes.xxl,
    fontWeight: 'bold',
  },
  email: {
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
  section: {
    width: '100%',
    gap: spacing.lg,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.sm,
  },
  optionText: {
    fontSize: fontSizes.md,
    fontWeight: '500',
    color: colors.textBody,
  },
});
