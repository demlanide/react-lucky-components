/**
 * Tabs type definitions
 */

import type React from 'react';
import type { ViewStyle } from 'react-native';
import type {
  BottomTabBarProps,
  BottomTabNavigationOptions,
} from '@react-navigation/bottom-tabs';

// ==================== Public Types ====================

export interface TabIcon {
  /** Current tint color (active or inactive) */
  color: string;
  /** Suggested icon size in dp */
  size: number;
  /** Whether this tab is currently focused */
  focused: boolean;
}

export interface TabItem {
  /** Unique route name for the tab */
  name: string;

  /** Display label shown beneath the icon */
  label: string;

  /** Screen or navigator component to render */
  component: React.ComponentType<any>;

  /**
   * Render function for the tab icon.
   * Receives the current tint color, suggested size, and focused state.
   */
  icon?: (props: TabIcon) => React.ReactNode;

  /** Badge count to show on the tab. Pass a positive number to show, undefined/0 to hide. */
  badge?: number;

  /** Per-tab navigation options override */
  options?: BottomTabNavigationOptions;

  /** Accessibility label override for screen readers */
  accessibilityLabel?: string;

  /** Test ID for automated testing */
  testID?: string;
}

export interface TabsProps {
  /** Array of tab configurations to render */
  tabs: TabItem[];

  /** Route name of the tab to show on first render */
  initialTab?: string;

  /** Custom style applied to the outer tab bar container */
  tabBarStyle?: ViewStyle;

  /** Active tab tint color @default colors.primary */
  activeTintColor?: string;

  /** Inactive tab tint color @default '#404040' */
  inactiveTintColor?: string;

  /** Whether to show text labels beneath icons @default true */
  showLabels?: boolean;

  /** Global screen options forwarded to every tab screen */
  screenOptions?: BottomTabNavigationOptions;

  /** Test ID for the tab navigator wrapper */
  testID?: string;
}

// ==================== Internal Types ====================

export interface FloatingTabBarProps extends BottomTabBarProps {
  tabs: TabItem[];
  activeColor: string;
  inactiveColor?: string;
  showLabels: boolean;
  containerStyle?: ViewStyle;
}
