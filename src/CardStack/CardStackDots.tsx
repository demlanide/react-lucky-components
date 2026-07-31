import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View, TouchableOpacity, LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector, type GestureStateChangeEvent, type GestureUpdateEvent, type PanGestureHandlerEventPayload } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  type SharedValue,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { CARD_STACK_DOTS_TOKENS as D } from './constants';
import type { CardStackDotsProps } from './types';

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

export function CardStackDots({
  count,
  activeIndex,
  onDotPress,
  position = 'bottom',
  dotSize = D.dotSize,
  dotGap = D.dotGap,
  dotColor = D.dotColor,
  dotActiveOpacity = D.dotActiveOpacity,
  dotInactiveOpacity = D.dotInactiveOpacity,
  glassIntensity = D.glassIntensity,
  glassTint = D.glassTint,
  style,
}: CardStackDotsProps) {
  const isVertical = position === 'left' || position === 'right';
  const containerH = useSharedValue(0);
  const lastPanIdx = useSharedValue(-1);
  const pressing = useSharedValue(0);
  const offsetSV = useSharedValue(0);
  const dotStep = dotSize + dotGap;

  const [outerW, setOuterW] = useState(0);

  const innerWAvail = Math.max(0, outerW - 2 * D.pillHorizontalPadding);
  const fitN = isVertical || outerW === 0
    ? count
    : Math.max(1, Math.floor((innerWAvail + dotGap) / dotStep));
  const visibleCount = Math.min(count, fitN);
  const hasOverflow = !isVertical && count > visibleCount;
  const maxOffset = Math.max(0, count - visibleCount);

  const innerW = visibleCount * dotStep - dotGap;
  const pillW = innerW + 2 * D.pillHorizontalPadding;

  const halfBand = Math.floor((visibleCount - 1) / 2);
  const targetOffset = hasOverflow ? clamp(activeIndex - halfBand, 0, maxOffset) : 0;

  useEffect(() => {
    offsetSV.value = withTiming(targetOffset, { duration: 260 });
  }, [targetOffset, offsetSV]);

  const handleOuterLayout = useCallback((e: LayoutChangeEvent) => {
    setOuterW(e.nativeEvent.layout.width);
  }, []);

  const handlePillLayout = useCallback(
    (e: LayoutChangeEvent) => {
      containerH.value = e.nativeEvent.layout.height;
    },
    [containerH]
  );

  // Index math uses the gesture's LOCAL coordinates (e.x/e.y are relative to
  // the view the detector is attached to — the pill itself). Never derive it
  // from absoluteX + a measureInWindow'd origin: the one-shot measurement can
  // land mid-transition (release builds lay out fast enough to hit it) and a
  // stale origin sends every touch to a clamped index.
  const handlePan = useCallback(
    (x: number, y: number) => {
      'worklet';
      if (isVertical) {
        const total = count * dotStep - dotGap;
        const start = (containerH.value - total) / 2;
        const idx = Math.round((y - start) / dotStep);
        const clamped = Math.max(0, Math.min(count - 1, idx));
        if (clamped !== lastPanIdx.value) {
          lastPanIdx.value = clamped;
          runOnJS(onDotPress)(clamped);
        }
        return;
      }
      const stripCoord = (x - D.pillHorizontalPadding) + offsetSV.value * dotStep;
      const idx = Math.round(stripCoord / dotStep);
      const clamped = Math.max(0, Math.min(count - 1, idx));
      if (clamped !== lastPanIdx.value) {
        lastPanIdx.value = clamped;
        runOnJS(onDotPress)(clamped);
      }
    },
    [
      count,
      dotStep,
      dotGap,
      isVertical,
      containerH,
      lastPanIdx,
      onDotPress,
      offsetSV,
    ]
  );

  const panGesture = Gesture.Pan()
    .onBegin((e: GestureStateChangeEvent<PanGestureHandlerEventPayload>) => {
      pressing.value = withTiming(1, { duration: D.pressAnimateIn });
      lastPanIdx.value = -1;
      handlePan(e.x, e.y);
    })
    .onUpdate((e: GestureUpdateEvent<PanGestureHandlerEventPayload>) => {
      handlePan(e.x, e.y);
    })
    .onEnd(() => {
      pressing.value = withTiming(0, { duration: D.pressAnimateOut });
      lastPanIdx.value = -1;
    })
    .onFinalize(() => {
      pressing.value = withTiming(0, { duration: D.pressAnimateOut });
    });

  const glassStyle = useAnimatedStyle(() => ({
    opacity: pressing.value * 0.8,
    transform: [{ scale: D.glassRestScale + pressing.value * (1 - D.glassRestScale) }],
  }));

  const stripStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -offsetSV.value * dotStep }],
  }));

  if (count <= 1) return null;

  if (isVertical) {
    return (
      <View style={[styles.outerWrap, styles.outerWrapVertical, style]}>
        <GestureDetector gesture={panGesture}>
          <View
            style={[
              styles.touchArea,
              styles.touchAreaVertical,
              {
                gap: dotGap,
                paddingHorizontal: D.pillHorizontalPadding,
                paddingVertical: D.pillVerticalPadding,
              },
            ]}
            onLayout={handlePillLayout}
          >
            <Animated.View style={[styles.glassPill, glassStyle]}>
              <BlurView
                intensity={glassIntensity}
                tint={glassTint}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
            {Array.from({ length: count }, (_, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => onDotPress(i)}
                hitSlop={{ top: 4, bottom: 4, left: 12, right: 12 }}
                accessibilityRole="button"
                accessibilityLabel={`Go to item ${i + 1}`}
              >
                <View
                  style={{
                    width: dotSize,
                    height: dotSize,
                    borderRadius: dotSize / 2,
                    backgroundColor: dotColor,
                    opacity: i === activeIndex ? dotActiveOpacity : dotInactiveOpacity,
                  }}
                />
              </TouchableOpacity>
            ))}
          </View>
        </GestureDetector>
      </View>
    );
  }

  return (
    <View
      style={[styles.outerWrap, styles.outerWrapHorizontal, style]}
      onLayout={handleOuterLayout}
    >
      <GestureDetector gesture={panGesture}>
        <View
          style={[
            styles.touchArea,
            styles.touchAreaHorizontal,
            {
              width: pillW,
              paddingHorizontal: D.pillHorizontalPadding,
              paddingVertical: D.pillVerticalPadding,
            },
          ]}
          onLayout={handlePillLayout}
        >
          <Animated.View style={[styles.glassPill, glassStyle]}>
            <BlurView
              intensity={glassIntensity}
              tint={glassTint}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>

          <View style={[styles.stripViewport, { width: innerW, height: dotSize }]}>
            <Animated.View
              style={[styles.strip, { gap: dotGap }, stripStyle]}
            >
              {Array.from({ length: count }, (_, i) => (
                <DotItem
                  key={i}
                  index={i}
                  offsetSV={offsetSV}
                  visibleCount={visibleCount}
                  maxOffset={maxOffset}
                  dotSize={dotSize}
                  isActive={i === activeIndex}
                  dotColor={dotColor}
                  activeOpacity={dotActiveOpacity}
                  inactiveOpacity={dotInactiveOpacity}
                  onPress={onDotPress}
                />
              ))}
            </Animated.View>
          </View>
        </View>
      </GestureDetector>
    </View>
  );
}

interface DotItemProps {
  index: number;
  offsetSV: SharedValue<number>;
  visibleCount: number;
  maxOffset: number;
  dotSize: number;
  isActive: boolean;
  dotColor: string;
  activeOpacity: number;
  inactiveOpacity: number;
  onPress: (i: number) => void;
}

function DotItem({
  index,
  offsetSV,
  visibleCount,
  maxOffset,
  dotSize,
  isActive,
  dotColor,
  activeOpacity,
  inactiveOpacity,
  onPress,
}: DotItemProps) {
  const baseOpacity = isActive ? activeOpacity : inactiveOpacity;
  const animStyle = useAnimatedStyle(() => {
    const slot = index - offsetSV.value;
    const distL = slot;
    const distR = visibleCount - 1 - slot;
    const leftFade = Math.min(1, Math.max(0, offsetSV.value));
    const rightFade = Math.min(1, Math.max(0, maxOffset - offsetSV.value));
    const shrinkL = Math.max(0, 1 - distL / 2) * leftFade;
    const shrinkR = Math.max(0, 1 - distR / 2) * rightFade;
    const shrink = Math.min(1, Math.max(0, Math.max(shrinkL, shrinkR)));
    const scale = 1 - shrink * 0.7;
    const inWindow = slot > -0.5 && slot < visibleCount - 0.5;
    return {
      opacity: inWindow ? baseOpacity : 0,
      transform: [{ scale }],
    };
  });

  return (
    <TouchableOpacity
      onPress={() => onPress(index)}
      hitSlop={{ top: 12, bottom: 12, left: 4, right: 4 }}
      accessibilityRole="button"
      accessibilityLabel={`Go to item ${index + 1}`}
    >
      <Animated.View
        style={[
          {
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: dotColor,
          },
          animStyle,
        ]}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  outerWrap: {
    alignItems: 'center',
  },
  outerWrapHorizontal: {
    alignSelf: 'stretch',
    paddingBottom: 0,
  },
  outerWrapVertical: {
    justifyContent: 'center',
  },
  touchArea: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 28,
  },
  touchAreaHorizontal: {
    flexDirection: 'row',
  },
  touchAreaVertical: {
    flexDirection: 'column',
    minHeight: 0,
    minWidth: 28,
  },
  glassPill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 50,
    overflow: 'hidden',
    backgroundColor: `rgba(0, 0, 0, ${D.glassBaseOpacity})`,
  },
  stripViewport: {
    overflow: 'hidden',
  },
  strip: {
    flexDirection: 'row',
  },
});
