import { useCallback, useRef } from 'react';
import { type PanGestureHandlerEventPayload } from 'react-native-gesture-handler';
import { Gesture } from 'react-native-gesture-handler';
import {
  useSharedValue,
  useDerivedValue,
  withTiming,
  withSpring,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { CARD_STACK_TOKENS as T } from './constants';

interface UseSwipeGestureOptions {
  activeIndex: number;
  swipeThreshold: number;
  swipeVelocity: number;
  swipeCommitDuration: number;
  maxVisible: number;
  canCommitSwipe: boolean;
  onSwipeRelease?: () => void;
  onSwiped: () => void;
}

export function useSwipeGesture({
  activeIndex,
  swipeThreshold,
  swipeVelocity,
  swipeCommitDuration,
  maxVisible,
  canCommitSwipe,
  onSwipeRelease,
  onSwiped,
}: UseSwipeGestureOptions) {
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const flying = useSharedValue(false);
  const swipeCommitProgress = useSharedValue(0);

  const prevIndex = useRef(activeIndex);
  if (prevIndex.current !== activeIndex) {
    prevIndex.current = activeIndex;
    tx.value = 0;
    ty.value = 0;
    flying.value = false;
    swipeCommitProgress.value = 0;
  }

  const progress = useDerivedValue(() => {
    if (flying.value) return 1;
    return Math.min(
      Math.sqrt(tx.value ** 2 + ty.value ** 2) / swipeThreshold,
      1
    );
  });

  const onSwipeEnd = useCallback(() => {
    onSwiped();
  }, [onSwiped]);
  const onSwipeReleaseStart = useCallback(() => {
    onSwipeRelease?.();
  }, [onSwipeRelease]);

  const pan = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .activeOffsetY([-10, 10])
    .onUpdate((e: PanGestureHandlerEventPayload) => {
      if (flying.value) return;
      tx.value = e.translationX;
      ty.value = e.translationY;
    })
    .onEnd((e: PanGestureHandlerEventPayload) => {
      if (flying.value) return;

      const dist = Math.sqrt(e.translationX ** 2 + e.translationY ** 2);
      const vel = Math.sqrt(e.velocityX ** 2 + e.velocityY ** 2);

      if (canCommitSwipe && (dist > swipeThreshold || vel > swipeVelocity)) {
        flying.value = true;
        runOnJS(onSwipeReleaseStart)();
        const angle = Math.atan2(
          e.translationY + e.velocityY * 0.15,
          e.translationX + e.velocityX * 0.15
        );
        const targetX = Math.cos(angle) * T.flyDistance;
        const targetY = Math.sin(angle) * T.flyDistance;
        const commitDuration = Math.max(
          0,
          Math.min(swipeCommitDuration, T.flyDuration)
        );

        tx.value = withTiming(
          targetX,
          { duration: T.flyDuration, easing: Easing.out(Easing.cubic) }
        );
        ty.value = withTiming(
          targetY,
          { duration: T.flyDuration, easing: Easing.out(Easing.cubic) }
        );
        swipeCommitProgress.value = 0;
        swipeCommitProgress.value = withTiming(
          1,
          { duration: commitDuration, easing: Easing.linear },
          (finished) => {
            if (finished) runOnJS(onSwipeEnd)();
          }
        );
      } else {
        tx.value = withSpring(0, {
          damping: T.springDamping,
          stiffness: T.springStiffness,
        });
        ty.value = withSpring(0, {
          damping: T.springDamping,
          stiffness: T.springStiffness,
        });
      }
    });

  const triggerSwipe = useCallback(() => {
    if (flying.value) return;
    flying.value = true;
    onSwipeReleaseStart();

    const duration = T.programmaticSwipeDuration;
    const targetX = T.flyDistance;
    tx.value = withTiming(targetX, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
    ty.value = withTiming(0, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
    swipeCommitProgress.value = 0;
    swipeCommitProgress.value = withTiming(
      1,
      { duration, easing: Easing.linear },
      (finished) => {
        if (finished) runOnJS(onSwipeEnd)();
      }
    );
  }, [onSwipeEnd, onSwipeReleaseStart]);

  const resetSwipe = useCallback(() => {
    tx.value = 0;
    ty.value = 0;
    flying.value = false;
    swipeCommitProgress.value = 0;
  }, []);

  return { pan, tx, ty, progress, triggerSwipe, resetSwipe };
}
