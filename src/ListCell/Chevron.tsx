import React from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { CHEVRON_COLOR, CHEVRON_CONTAINER_SIZE, CHEVRON_STROKE_WIDTH } from './constants';

export interface ChevronProps {
  /** Stroke colour. @default '#C7C7CC' */
  color?: string;
  /** Outer container size. @default 24 */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * A simple right-pointing chevron (">") built with View borders.
 * Matches the 24 × 24 icon container from the Figma design.
 */
export function Chevron({
  color = CHEVRON_COLOR,
  size = CHEVRON_CONTAINER_SIZE,
  style,
}: ChevronProps) {
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      <View
        style={{
          width: 8.5,
          height: 8.5,
          borderTopWidth: CHEVRON_STROKE_WIDTH,
          borderRightWidth: CHEVRON_STROKE_WIDTH,
          borderColor: color,
          transform: [{ rotate: '45deg' }],
        }}
      />
    </View>
  );
}
