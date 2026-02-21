import React, { useCallback } from 'react';
import { StyleSheet, View, TouchableOpacity, LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector, type GestureStateChangeEvent, type GestureUpdateEvent, type PanGestureHandlerEventPayload } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { CARD_STACK_DOTS_TOKENS as D } from './constants';
import type { CardStackDotsProps } from './types';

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
  const containerX = useSharedValue(0);
  const containerY = useSharedValue(0);
  const containerW = useSharedValue(0);
  const containerH = useSharedValue(0);
  const lastPanIdx = useSharedValue(-1);
  const pressing = useSharedValue(0);
  const dotStep = dotSize + dotGap;

  const handleLayout = useCallback(
    (e: LayoutChangeEvent) => {
      containerW.value = e.nativeEvent.layout.width;
      containerH.value = e.nativeEvent.layout.height;
      e.target.measureInWindow?.((x: number, y: number) => {
        containerX.value = x;
        containerY.value = y;
      });
    },
    [containerW, containerH, containerX, containerY]
  );

  const handlePan = useCallback(
    (absoluteX: number, absoluteY: number) => {
      'worklet';
      const total = count * dotStep - dotGap;
      const start = isVertical
        ? containerY.value + (containerH.value - total) / 2
        : containerX.value + (containerW.value - total) / 2;
      const coord = isVertical ? absoluteY : absoluteX;
      const idx = Math.round((coord - start) / dotStep);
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
      containerX,
      containerY,
      containerW,
      containerH,
      lastPanIdx,
      onDotPress,
    ]
  );

  const panGesture = Gesture.Pan()
    .onBegin((e: GestureStateChangeEvent<PanGestureHandlerEventPayload>) => {
      pressing.value = withTiming(1, { duration: D.pressAnimateIn });
      lastPanIdx.value = -1;
      handlePan(e.absoluteX, e.absoluteY);
    })
    .onUpdate((e: GestureUpdateEvent<PanGestureHandlerEventPayload>) => {
      handlePan(e.absoluteX, e.absoluteY);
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

  if (count <= 1) return null;

  return (
    <View
      style={[
        styles.outerWrap,
        isVertical ? styles.outerWrapVertical : styles.outerWrapHorizontal,
        style,
      ]}
    >
      <GestureDetector gesture={panGesture}>
        <View
          style={[
            styles.touchArea,
            isVertical ? styles.touchAreaVertical : styles.touchAreaHorizontal,
            {
              gap: dotGap,
              paddingHorizontal: D.pillHorizontalPadding,
              paddingVertical: D.pillVerticalPadding,
            },
          ]}
          onLayout={handleLayout}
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
              hitSlop={{ top: 12, bottom: 12, left: 4, right: 4 }}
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

const styles = StyleSheet.create({
  outerWrap: {
    alignItems: 'center',
  },
  outerWrapHorizontal: {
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
});
