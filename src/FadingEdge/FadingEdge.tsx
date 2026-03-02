import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import type { FadingEdgeProps } from './types';

const DEFAULT_HEIGHT = 28;
const DEFAULT_COLOR = '#000000';
const DEFAULT_OPACITY = 0.12;

export function FadingEdge({
  position,
  height = DEFAULT_HEIGHT,
  color = DEFAULT_COLOR,
  opacity = DEFAULT_OPACITY,
  style,
}: FadingEdgeProps) {
  const gradientId = useMemo(
    () => `fading-edge-${position}-${Math.random().toString(36).slice(2, 10)}`,
    [position],
  );

  const isTop = position === 'top';

  return (
    <View
      pointerEvents="none"
      style={[
        styles.base,
        isTop ? styles.top : styles.bottom,
        { height },
        style,
      ]}
    >
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <Stop
              offset="0%"
              stopColor={color}
              stopOpacity={isTop ? opacity : 0}
            />
            <Stop
              offset="100%"
              stopColor={color}
              stopOpacity={isTop ? 0 : opacity}
            />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${gradientId})`} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  top: {
    top: 0,
  },
  bottom: {
    bottom: 0,
  },
});
