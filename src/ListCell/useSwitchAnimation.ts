import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { TRAVEL } from './constants';

export interface SwitchAnimationColors {
  activeTrackColor: string;
  inactiveTrackColor: string;
}

export function useSwitchAnimation(
  value: boolean,
  { activeTrackColor, inactiveTrackColor }: SwitchAnimationColors
) {
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue: value ? 1 : 0,
      useNativeDriver: false, // required for backgroundColor interpolation
      bounciness: 2,
      speed: 15,
    }).start();
  }, [value, anim]);

  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, TRAVEL],
  });

  const trackBg = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [inactiveTrackColor, activeTrackColor],
  });

  const indicatorOpacity = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });

  const circleOpacity = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0, 0],
  });

  return { translateX, trackBg, indicatorOpacity, circleOpacity };
}
