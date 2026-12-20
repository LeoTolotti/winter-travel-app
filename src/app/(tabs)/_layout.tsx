import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';
import { colors, radius, spacing } from '@/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

// expo-router types the tab color as ColorValue, while Ionicons expects
// string | OpaqueColorValue; the tab bar always passes a plain string
const tabIcon = (name: IconName) =>
  function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    return <Ionicons name={name} size={size} color={color as string} />;
  };

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          margin: spacing.lg,
          bottom: 20,
          elevation: 10,
          backgroundColor: colors.surface,
          borderRadius: radius.xl,
          height: 60,
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.25,
          shadowRadius: 3.5,
          paddingBottom: spacing.xs,
        },
        tabBarIconStyle: {
          justifyContent: 'center',
          alignItems: 'center',
          padding: 0,
          flex: 1,
        },

        tabBarActiveTintColor: colors.backgroundDark,
        tabBarInactiveTintColor: colors.inactive,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: tabIcon('home-sharp'),
        }}
      />

      <Tabs.Screen
        name="calendar"
        options={{
          tabBarIcon: tabIcon('calendar-sharp'),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: tabIcon('search-sharp'),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: tabIcon('person-sharp'),
        }}
      />
    </Tabs>
  );
}
