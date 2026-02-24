import React, { useRef } from 'react';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  useAnimatedStyle,
  interpolate,
  type SharedValue,
} from 'react-native-reanimated';
import { CARD_STACK_TOKENS as T } from './constants';

interface StackCardProps {
  isTop: boolean;
  position: number;
  visible: boolean;
  pan: ReturnType<typeof Gesture.Pan>;
  topStyle: Record<string, unknown>;
  progress: SharedValue<number>;
  maxVisible: number;
  style: any;
  children: React.ReactNode;
}

/**
 * Unified card wrapper that keeps a stable React identity regardless of
 * whether the card is the active (top) card or a behind/off-screen card.
 * By always rendering inside a GestureDetector, the component tree structure
 * never changes when a card transitions between positions, so React preserves
 * the instance and all its internal state (images, layout measurements, etc.).
 */
export function StackCard({
  isTop,
  position,
  visible,
  pan,
  topStyle,
  progress,
  maxVisible,
  style,
  children,
}: StackCardProps) {
  const noop = useRef(Gesture.Manual()).current;

  const behindStyle = useAnimatedStyle(() => ({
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
    opacity: visible
      ? interpolate(progress.value, [0, 0.001], [0, 1], Extrapolation.CLAMP)
      : 0,
    zIndex: visible ? maxVisible - position : -1,
  }));

  return (
    <GestureDetector gesture={isTop ? pan : noop}>
      <Animated.View
        style={[style, isTop ? topStyle : behindStyle]}
        pointerEvents={isTop ? 'auto' : 'none'}
      >
        {children}
      </Animated.View>
    </GestureDetector>
  );
}
