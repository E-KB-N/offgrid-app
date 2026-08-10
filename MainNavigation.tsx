import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ComponentProps } from 'react';
import FocusScreen from './screens/FocusScreen';
import SettingsScreen from './screens/SettingsScreen';
import StatsScreen from './screens/StatsScreen';

export type MainTabParamList = {
  Focus: undefined;
  Stats: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();
const ACTIVE_COLOR = '#173E32';
const INACTIVE_COLOR = '#9EA7A1';

type TabIconName = ComponentProps<typeof Ionicons>['name'];

const TAB_ICONS: Record<
  keyof MainTabParamList,
  { active: TabIconName; inactive: TabIconName }
> = {
  Focus: { active: 'timer', inactive: 'timer-outline' },
  Stats: { active: 'bar-chart', inactive: 'bar-chart-outline' },
  Settings: { active: 'settings', inactive: 'settings-outline' },
};

export default function MainNavigation() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      initialRouteName="Focus"
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerShadowVisible: false,
        headerTitleStyle: {
          color: '#14221D',
          fontSize: 18,
          fontWeight: '700',
        },
        sceneStyle: {
          backgroundColor: '#F3F6F4',
        },
        tabBarActiveTintColor: ACTIVE_COLOR,
        tabBarInactiveTintColor: INACTIVE_COLOR,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingTop: 8,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
          borderTopColor: '#E4E9E6',
          backgroundColor: '#FFFFFF',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, focused, size }) => {
          const icons = TAB_ICONS[route.name];

          return (
            <Ionicons
              color={color}
              name={focused ? icons.active : icons.inactive}
              size={size}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Focus" component={FocusScreen} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}