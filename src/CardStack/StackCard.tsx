import React from 'react';
import Animated, {
  Extrapolation,
  useAnimatedStyle,
  interpolate,
  type SharedValue,
} from 'react-native-reanimated';
import { CARD_STACK_TOKENS as T } from './constants';

interface StackCardProps {
  /** This card's index in the data array (stable — keys are item-identity). */
  index: number;
  dataLength: number;
  /**
   * React's view of "is this the top card" — used ONLY for pointerEvents.
   * All visual state derives from the shared values below, so the visuals
   * never wait on a React commit. The swipe gesture lives on the stack
   * viewport (one GestureDetector in CardStack), NOT per card: moving a
   * single gesture instance between detectors breaks it on backward index
   * jumps — the newly-top detector attaches (new handlerTag) before the old
   * one detaches, and the detach then drops the just-created handler.
   */
  isTop: boolean;
  activeIndexSv: SharedValue<number>;
  flyingIndex: SharedValue<number>;
  flyTx: SharedValue<number>;
  flyTy: SharedValue<number>;
  tx: SharedValue<number>;
  ty: SharedValue<number>;
  progress: SharedValue<number>;
  maxVisible: number;
  style: any;
  children: React.ReactNode;
}

/**
 * Unified card wrapper with a single useAnimatedStyle whose branches are
 * all driven by shared values (never by React props), so the committed-swipe
 * index flip — which happens atomically on the UI thread in useSwipeGesture —
 * restyles every card in the same frame. Deriving top/behind from React
 * props here is what used to flash the previous card's content for a frame:
 * the UI thread kept the old branch while the drag values were already reset.
 */
export function StackCard({
  index,
  dataLength,
  isTop,
  activeIndexSv,
  flyingIndex,
  flyTx,
  flyTy,
  tx,
  ty,
  progress,
  maxVisible,
  style,
  children,
}: StackCardProps) {
  const animStyle = useAnimatedStyle(() => {
    // The just-swiped card keeps flying on its own values: the index flip
    // happens at swipeCommitDuration (early), long before flyDuration ends,
    // and must not cut the fly-out short.
    if (flyingIndex.value === index) {
      return {
        transform: [
          { translateX: flyTx.value },
          { translateY: flyTy.value },
          { rotate: `${flyTx.value * T.rotationPerPx}deg` },
        ],
        opacity: 1,
        zIndex: maxVisible + 1,
      };
    }

    const offset =
      (index - activeIndexSv.value + dataLength) % dataLength;

    if (offset === 0) {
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

    const visible = offset < maxVisible;
    return {
      transform: [
        {
          scale: interpolate(
            progress.value,
            [0, 1],
            [1 - T.scaleStep * offset, 1 - T.scaleStep * (offset - 1)]
          ),
        },
        {
          translateY: interpolate(
            progress.value,
            [0, 1],
            [T.offsetStep * offset, T.offsetStep * (offset - 1)]
          ),
        },
      ],
      opacity: visible
        ? interpolate(progress.value, [0, 0.001], [0, 1], Extrapolation.CLAMP)
        : 0,
      zIndex: visible ? maxVisible - offset : -1,
    };
  });

  return (
    <Animated.View
      style={[style, animStyle]}
      pointerEvents={isTop ? 'auto' : 'none'}
    >
      {children}
    </Animated.View>
  );
}
