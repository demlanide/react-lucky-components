import React from 'react';
import { Animated } from 'react-native';
import { CircleOff, Indicator, Knob, Track } from './styles';

export interface SwitchTrackProps {
  /** Animated track background (interpolated color) */
  trackBg: Animated.AnimatedInterpolation<string | number>;
  /** Animated knob translateX */
  translateX: Animated.AnimatedInterpolation<number>;
  /** Animated indicator opacity */
  indicatorOpacity: Animated.AnimatedInterpolation<number>;
  /** Animated circle opacity (off state) */
  circleOpacity: Animated.AnimatedInterpolation<number>;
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
  circleOpacity,
  thumbColor,
  disabled = false,
}: SwitchTrackProps) {
  return (
    <Track
      $disabled={disabled}
      style={{ backgroundColor: trackBg }}
    >
      <Indicator
        style={{ opacity: indicatorOpacity, backgroundColor: thumbColor }}
      />
      <CircleOff
        style={{ opacity: circleOpacity, borderColor: thumbColor }}
      />
      <Knob
        style={{ backgroundColor: thumbColor, transform: [{ translateX }] }}
      />
    </Track>
  );
}
