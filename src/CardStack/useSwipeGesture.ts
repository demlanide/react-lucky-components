import { useCallback, useMemo, useRef } from 'react';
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
  dataLength: number;
  swipeThreshold: number;
  swipeVelocity: number;
  swipeCommitDuration: number;
  canCommitSwipe: boolean;
  onSwipeRelease?: () => void;
  onSwiped: () => void;
}

/**
 * Swipe state for the card stack.
 *
 * The active index lives in a shared value (`activeIndexSv`) and the index
 * flip on a committed swipe happens ON THE UI THREAD, in the same batch as
 * resetting the drag values. This is what keeps the handoff glitch-free:
 * when the flip was driven by React state (runOnJS -> setState -> re-render
 * -> reset during render), the UI thread kept animating with the OLD tree
 * for a frame or two after the values were reset, which flashed the
 * previous card in the top slot. React state still catches up via
 * `onSwiped` — but only for gesture attachment and the dots, never for
 * anything visual.
 *
 * The just-swiped card also gets its own fly-out values (`flyTx`/`flyTy`,
 * with `flyingIndex` marking whose they are), so the early index flip (at
 * `swipeCommitDuration`, well before `flyDuration` ends) no longer cuts the
 * fly-out animation short.
 */
export function useSwipeGesture({
  activeIndex,
  dataLength,
  swipeThreshold,
  swipeVelocity,
  swipeCommitDuration,
  canCommitSwipe,
  onSwipeRelease,
  onSwiped,
}: UseSwipeGestureOptions) {
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const flying = useSharedValue(false);
  const swipeCommitProgress = useSharedValue(0);
  const activeIndexSv = useSharedValue(activeIndex);
  /** Data index of the card currently flying off-screen, or -1. */
  const flyingIndex = useSharedValue(-1);
  const flyTx = useSharedValue(0);
  const flyTy = useSharedValue(0);

  const prevIndex = useRef(activeIndex);
  if (prevIndex.current !== activeIndex) {
    prevIndex.current = activeIndex;
    if (activeIndexSv.value !== activeIndex) {
      // External navigation (dot press / programmatic jump): snap the UI
      // thread to the new index and clear any in-flight gesture state.
      activeIndexSv.value = activeIndex;
      tx.value = 0;
      ty.value = 0;
      flying.value = false;
      swipeCommitProgress.value = 0;
      flyingIndex.value = -1;
    }
    // Otherwise React is just catching up with a swipe the UI thread already
    // applied atomically — touching the values here would re-introduce the
    // one-frame flash of the previous card.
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

  const pan = useMemo(
    () =>
      Gesture.Pan()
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
            // Hand the current drag position over to the dedicated fly-out
            // values BEFORE clearing tx/ty; `flying` keeps progress at 1 so
            // the behind cards hold their raised positions until the flip.
            const flyingDi = activeIndexSv.value;
            flying.value = true;
            flyingIndex.value = flyingDi;
            flyTx.value = tx.value;
            flyTy.value = ty.value;
            tx.value = 0;
            ty.value = 0;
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

            flyTx.value = withTiming(
              targetX,
              { duration: T.flyDuration, easing: Easing.out(Easing.cubic) }
            );
            flyTy.value = withTiming(
              targetY,
              { duration: T.flyDuration, easing: Easing.out(Easing.cubic) },
              (finished) => {
                // Release the fly-out slot (unless a newer swipe claimed it).
                if (finished && flyingIndex.value === flyingDi) {
                  flyingIndex.value = -1;
                }
              }
            );
            swipeCommitProgress.value = 0;
            swipeCommitProgress.value = withTiming(
              1,
              { duration: commitDuration, easing: Easing.linear },
              (finished) => {
                // The atomic flip: index + drag state change in ONE UI-thread
                // batch, so no frame can ever mix old index with new values.
                // `flying` guards against an external jump that reset state
                // while this timer was running.
                if (finished && flying.value) {
                  activeIndexSv.value = (flyingDi + 1) % dataLength;
                  flying.value = false;
                  runOnJS(onSwipeEnd)();
                }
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
        }),
    [
      canCommitSwipe,
      swipeThreshold,
      swipeVelocity,
      swipeCommitDuration,
      dataLength,
      onSwipeEnd,
      onSwipeReleaseStart,
      // Shared values are stable refs; listed for completeness.
      tx,
      ty,
      flying,
      swipeCommitProgress,
      activeIndexSv,
      flyingIndex,
      flyTx,
      flyTy,
    ]
  );

  const triggerSwipe = useCallback(() => {
    if (flying.value) return;
    const flyingDi = activeIndexSv.value;
    flying.value = true;
    flyingIndex.value = flyingDi;
    flyTx.value = tx.value;
    flyTy.value = ty.value;
    tx.value = 0;
    ty.value = 0;
    onSwipeReleaseStart();

    const duration = T.programmaticSwipeDuration;
    const targetX = T.flyDistance;
    flyTx.value = withTiming(targetX, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
    flyTy.value = withTiming(
      0,
      { duration, easing: Easing.out(Easing.cubic) },
      (finished) => {
        if (finished && flyingIndex.value === flyingDi) {
          flyingIndex.value = -1;
        }
      }
    );
    swipeCommitProgress.value = 0;
    swipeCommitProgress.value = withTiming(
      1,
      { duration, easing: Easing.linear },
      (finished) => {
        if (finished && flying.value) {
          activeIndexSv.value = (flyingDi + 1) % dataLength;
          flying.value = false;
          runOnJS(onSwipeEnd)();
        }
      }
    );
  }, [
    dataLength,
    onSwipeEnd,
    onSwipeReleaseStart,
    tx,
    ty,
    flying,
    swipeCommitProgress,
    activeIndexSv,
    flyingIndex,
    flyTx,
    flyTy,
  ]);

  const resetSwipe = useCallback(() => {
    activeIndexSv.value = prevIndex.current;
    tx.value = 0;
    ty.value = 0;
    flying.value = false;
    swipeCommitProgress.value = 0;
    flyingIndex.value = -1;
  }, [activeIndexSv, tx, ty, flying, swipeCommitProgress, flyingIndex]);

  return {
    pan,
    tx,
    ty,
    progress,
    activeIndexSv,
    flyingIndex,
    flyTx,
    flyTy,
    triggerSwipe,
    resetSwipe,
  };
}
