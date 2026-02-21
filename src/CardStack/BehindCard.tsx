import React from 'react';
import Animated, {
  Extrapolation,
  useAnimatedStyle,
  interpolate,
} from 'react-native-reanimated';
import { CARD_STACK_TOKENS as T } from './constants';

interface BehindCardProps {
  position: number;
  progress: Animated.SharedValue<number>;
  maxVisible: number;
  style: any;
  children: React.ReactNode;
}

export function BehindCard({
  position,
  progress,
  maxVisible,
  style,
  children,
}: BehindCardProps) {
  const animStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: interpolate(
          progress.value,
          [0, 1],
          [1 - T.scaleStep * position, 1 - T.scaleStep * (position - 1)]
        ),
      },
      {
        translateY: interpolate(
          progress.value,
          [0, 1],
          [T.offsetStep * position, T.offsetStep * (position - 1)]
        ),
      },
    ],
    opacity: interpolate(
      progress.value,
      [0, 0.001],
      [0, 1],
      Extrapolation.CLAMP
    ),
    zIndex: maxVisible - position,
  }));

  return (
    <Animated.View style={[style, animStyle]} pointerEvents="none">
      {children}
    </Animated.View>
  );
}
