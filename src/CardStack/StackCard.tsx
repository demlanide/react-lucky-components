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
  tx: SharedValue<number>;
  ty: SharedValue<number>;
  progress: SharedValue<number>;
  maxVisible: number;
  style: any;
  children: React.ReactNode;
}

/**
 * Unified card wrapper that keeps a stable React identity regardless of
 * whether the card is the active (top) card or a behind/off-screen card.
 *
 * Uses a single useAnimatedStyle for both states so that Reanimated never
 * needs to swap one animated style object for another on the native view,
 * which avoids stale property issues (e.g. opacity: 0 lingering after a
 * card transitions from behind to top).
 */
export function StackCard({
  isTop,
  position,
  visible,
  pan,
  tx,
  ty,
  progress,
  maxVisible,
  style,
  children,
}: StackCardProps) {
  const noop = useRef(Gesture.Manual()).current;

  const animStyle = useAnimatedStyle(() => {
    if (isTop) {
      return {
        transform: [
          { translateX: tx.value },
          { translateY: ty.value },
          { rotate: `${tx.value * T.rotationPerPx}deg` },
        ],
        opacity: 1,
        zIndex: maxVisible,
      };
    }

    return {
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
    };
  });

  return (
    <GestureDetector gesture={isTop ? pan : noop}>
      <Animated.View
        style={[style, animStyle]}
        pointerEvents={isTop ? 'auto' : 'none'}
      >
        {children}
      </Animated.View>
    </GestureDetector>
  );
}
