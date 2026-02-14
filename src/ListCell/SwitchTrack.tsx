import React from 'react';
import { Animated } from 'react-native';
import { styles } from './styles';

export interface SwitchTrackProps {
  /** Animated track background (interpolated color) */
  trackBg: Animated.AnimatedInterpolation<string | number>;
  /** Animated knob translateX */
  translateX: Animated.AnimatedInterpolation<number>;
  /** Animated indicator opacity */
  indicatorOpacity: Animated.AnimatedInterpolation<number>;
  /** Knob and indicator colour */
  thumbColor: string;
  disabled?: boolean;
}

/**
 * Presentational track + knob + indicator. No press handling or animation logic.
 */
export function SwitchTrack({
  trackBg,
  translateX,
  indicatorOpacity,
  thumbColor,
  disabled = false,
}: SwitchTrackProps) {
  return (
    <Animated.View
      style={[
        styles.track,
        { backgroundColor: trackBg },
        disabled && styles.trackDisabled,
      ]}
    >
      <Animated.View
        style={[
          styles.indicator,
          { opacity: indicatorOpacity, backgroundColor: thumbColor },
        ]}
      />
      <Animated.View
        style={[
          styles.knob,
          { backgroundColor: thumbColor, transform: [{ translateX }] },
        ]}
      />
    </Animated.View>
  );
}
