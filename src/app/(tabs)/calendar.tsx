import DescriptionTab from '@/components/DescriptionTab';
import { FocusAnimatedView } from '@/components/FocusAnimatedView';
import HeaderTabs from '@/components/HeaderTabs';
import { CalendarList } from 'react-native-calendars';
import { StyleSheet, View } from 'react-native';
import { texts } from '@/database/texts';
import { colors, radius, spacing } from '@/theme';

export default function CalendarScreen() {
  return (
    <FocusAnimatedView style={styles.centered}>
      <View style={styles.container}>
        <HeaderTabs text={texts.en.calendar} />
        <DescriptionTab>
          <CalendarList
            pastScrollRange={1}
            futureScrollRange={24}
            scrollEnabled
            showScrollIndicator={false}
            hideExtraDays={true}
            theme={{
              selectedDayBackgroundColor: colors.primary,
              todayTextColor: colors.primary,
              arrowColor: colors.primary,
              textDayFontWeight: '500',
              textMonthFontWeight: 'bold',
              textDayHeaderFontWeight: 'bold',
            }}
            style={styles.calendar}
          />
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
    width: '100%',
  },
  calendar: {
    marginTop: spacing.md,
    borderRadius: radius.sm,
  },
});
