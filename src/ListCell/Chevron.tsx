import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import styled from 'styled-components/native';
import { CHEVRON_COLOR, CHEVRON_CONTAINER_SIZE, CHEVRON_STROKE_WIDTH } from './constants';

export interface ChevronProps {
  /** Stroke colour. @default '#C7C7CC' */
  color?: string;
  /** Outer container size. @default 24 */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const ChevronContainer = styled.View<{ $size: number }>`
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  align-items: center;
  justify-content: center;
`;

const ChevronArrow = styled.View`
  width: 8.5px;
  height: 8.5px;
  border-top-width: ${CHEVRON_STROKE_WIDTH}px;
  border-right-width: ${CHEVRON_STROKE_WIDTH}px;
`;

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
    <ChevronContainer $size={size} style={style}>
      <ChevronArrow style={{ borderColor: color, transform: [{ rotate: '45deg' }] }} />
    </ChevronContainer>
  );
}
