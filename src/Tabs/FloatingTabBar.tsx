/**
 * FloatingTabBar
 *
 * Custom tab bar renderer with frosted-glass pill design.
 * Used internally by the Tabs component via the `tabBar` prop.
 */

import React, { useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { typography } from '../theme';

import type { FloatingTabBarProps } from './types';
import {
  TAB_WIDTH,
  ICON_SIZE,
  BLUR_INTENSITY,
  DEFAULT_INACTIVE_COLOR,
} from './constants';
import { styles } from './styles';

export function FloatingTabBar({
  state,
  navigation,
  tabs,
  activeColor,
  inactiveColor,
  showLabels,
  containerStyle,
}: FloatingTabBarProps) {
  const insets = useSafeAreaInsets();

  // Animated horizontal position of the selection indicator
  const translateX = useSharedValue(state.index * TAB_WIDTH);

  useEffect(() => {
    translateX.value = withTiming(state.index * TAB_WIDTH, {
      duration: 250,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, [state.index, translateX]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  // Bottom padding: use device safe-area or a minimum for devices without a home indicator
  const bottomPadding = Math.max(insets.bottom, 12);

  return (
    <>
      {/* Floating pill only – no spacer; content scrolls under the tab bar (liquid glass) */}
      <View
        style={[
          styles.outerContainer,
          { paddingBottom: bottomPadding },
          containerStyle,
        ]}
        pointerEvents="box-none"
      >
        {/* Shadow wrapper – separate from pill so overflow:hidden doesn't clip shadow */}
        <View style={styles.pillShadow}>
          {/* Pill container with clipped blur + glass */}
          <View style={styles.pill}>
            {/* Frosted-glass blur (iOS: native UIVisualEffectView, Android: fallback) */}
            <BlurView
              intensity={BLUR_INTENSITY}
              tint={Platform.OS === 'ios' ? 'systemChromeMaterialLight' : 'light'}
              style={StyleSheet.absoluteFill}
            />

            {/* Subtle tint overlay – keeps the glass from being fully clear */}
            <View style={styles.glassOverlay} />

            {/* Glass edge – thin white border that catches light */}
            <View style={styles.glassEdge} />

            {/* Specular highlight – bright line along the top rim */}
            <View style={styles.specularHighlight} />

            {/* Animated selection indicator */}
            <Animated.View style={[styles.indicator, indicatorStyle]} />

            {/* Tab buttons */}
            {state.routes.map((route, index) => {
              const isFocused = state.index === index;
              const tab = tabs[index];
              if (!tab) return null;

              // Icon and label stay black for both selected and unselected (selection = darker pill only)
              const tintColor = inactiveColor ?? DEFAULT_INACTIVE_COLOR;

              const onPress = () => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name, route.params);
                }
              };

              const onLongPress = () => {
                navigation.emit({
                  type: 'tabLongPress',
                  target: route.key,
                });
              };

              return (
                <Pressable
                  key={route.key}
                  onPress={onPress}
                  onLongPress={onLongPress}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: isFocused }}
                  accessibilityLabel={tab.accessibilityLabel || `${tab.label} tab`}
                  testID={tab.testID || `tab-${tab.name}`}
                  style={styles.tabButton}
                >
                  {/* Icon */}
                  {tab.icon && (
                    <View style={styles.iconContainer}>
                      {tab.icon({ color: tintColor, size: ICON_SIZE, focused: isFocused })}

                      {/* Badge */}
                      {tab.badge != null && tab.badge > 0 && (
                        <View style={styles.badge}>
                          <Text style={styles.badgeText}>
                            {tab.badge > 99 ? '99+' : String(tab.badge)}
                          </Text>
                        </View>
                      )}
                    </View>
                  )}

                  {/* Label */}
                  {showLabels && (
                    <Text
                      style={[
                        styles.label,
                        {
                          color: tintColor,
                          fontWeight: isFocused
                            ? typography.fontWeight.semibold
                            : typography.fontWeight.medium,
                        },
                      ]}
                      numberOfLines={1}
                    >
                      {tab.label}
                    </Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </>
  );
}
