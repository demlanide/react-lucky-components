/**
 * FloatingTabBar
 *
 * Custom tab bar renderer with frosted-glass pill design.
 * Used internally by the Tabs component via the `tabBar` prop.
 */

import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { FloatingTabBarProps } from './types';
import {
  TAB_WIDTH,
  ICON_SIZE,
  BLUR_INTENSITY,
} from './constants';
import {
  Badge,
  BadgeText,
  BlurLayer,
  GlassEdge,
  GlassOverlay,
  IconContainer,
  Indicator,
  LabelText,
  OuterContainer,
  Pill,
  PillShadow,
  SpecularHighlight,
  TabButton,
} from './styles';
import {
  formatBadgeValue,
  getBottomPadding,
  getTabAccessibilityLabel,
  getTabIconColor,
  getTabLabelColor,
  hasBadge,
} from './utilities';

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
  const bottomPadding = getBottomPadding(insets.bottom);

  return (
    <OuterContainer
      style={containerStyle}
      $bottomPadding={bottomPadding}
      pointerEvents="box-none"
    >
      <PillShadow>
        <Pill>
          <BlurLayer>
            <BlurView
              intensity={BLUR_INTENSITY}
              tint={Platform.OS === 'ios' ? 'systemChromeMaterialLight' : 'light'}
              style={{ flex: 1 }}
            />
          </BlurLayer>

          <GlassOverlay />
          <GlassEdge />
          <SpecularHighlight />
          <Indicator style={indicatorStyle} />

          {state.routes.map((route, index) => {
            const isFocused = state.index === index;
            const tab = tabs[index];
            if (!tab) return null;

            const iconColor = getTabIconColor(isFocused, activeColor, inactiveColor);
            const labelColor = getTabLabelColor(isFocused, activeColor, inactiveColor);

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
              <TabButton
                key={route.key}
                onPress={onPress}
                onLongPress={onLongPress}
                accessibilityRole="tab"
                accessibilityState={{ selected: isFocused }}
                accessibilityLabel={getTabAccessibilityLabel(tab)}
                testID={tab.testID ?? `tab-${tab.name}`}
              >
                {tab.icon && (
                  <IconContainer>
                    {tab.icon({ color: iconColor, size: ICON_SIZE, focused: isFocused })}
                    {hasBadge(tab.badge) && (
                      <Badge>
                        <BadgeText>{formatBadgeValue(tab.badge)}</BadgeText>
                      </Badge>
                    )}
                  </IconContainer>
                )}

                {showLabels && (
                  <LabelText
                    $color={labelColor}
                    $focused={isFocused}
                    numberOfLines={1}
                  >
                    {tab.label}
                  </LabelText>
                )}
              </TabButton>
            );
          })}
        </Pill>
      </PillShadow>
    </OuterContainer>
  );
}
