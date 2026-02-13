/**
 * Tabs Component
 *
 * Floating glass-effect bottom tab navigator matching the iOS-style Figma design
 * (node 27-746 / Tab Bar – iPhone). Built on @react-navigation/bottom-tabs with
 * a fully custom tab bar renderer.
 *
 * @example
 * ```tsx
 * import { Tabs, GroupTabIcon } from '@split-buddy/react-native-components';
 *
 * const tabs: TabItem[] = [
 *   { name: 'GroupsTab', label: 'Group', component: GroupsNav, icon: ({ color, size }) => <GroupTabIcon color={color} size={size} /> },
 * ];
 *
 * <Tabs tabs={tabs} />
 * ```
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import type { TabsProps } from './types';
import { DEFAULT_ACTIVE_COLOR, DEFAULT_INACTIVE_COLOR } from './constants';
import { FloatingTabBar } from './FloatingTabBar';

const Tab = createBottomTabNavigator();

export function Tabs({
  tabs,
  initialTab,
  tabBarStyle,
  activeTintColor = DEFAULT_ACTIVE_COLOR,
  inactiveTintColor = DEFAULT_INACTIVE_COLOR,
  showLabels = true,
  screenOptions,
  testID,
}: TabsProps) {
  return (
    <Tab.Navigator
      id={testID}
      initialRouteName={initialTab}
      tabBar={(props) => (
        <FloatingTabBar
          {...props}
          tabs={tabs}
          activeColor={activeTintColor}
          inactiveColor={inactiveTintColor}
          showLabels={showLabels}
          containerStyle={tabBarStyle}
        />
      )}
      screenOptions={{
        headerShown: false,
        ...screenOptions,
      }}
    >
      {tabs.map((tab) => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          options={tab.options}
        />
      ))}
    </Tab.Navigator>
  );
}
