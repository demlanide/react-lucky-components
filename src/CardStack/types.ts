import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export type CardStackDotsPosition = 'top' | 'bottom' | 'left' | 'right';

export interface CardStackProps<T> {
  data: T[];
  activeIndex: number;
  onSwipeRelease?: () => void;
  onSwiped: () => void;
  showDots?: boolean;
  dotsActiveIndex?: number;
  dotsPosition?: CardStackDotsPosition;
  onDotPress?: (index: number) => void;
  dotsStyle?: StyleProp<ViewStyle>;
  renderCard: (item: T, info: { index: number }) => ReactNode;
  keyExtractor: (item: T, index: number) => string;
  maxVisible?: number;
  swipeThreshold?: number;
  swipeVelocity?: number;
  swipeCommitDuration?: number;
  style?: StyleProp<ViewStyle>;
  cardStyle?: StyleProp<ViewStyle>;
}

export interface CardStackRef {
  /** Programmatically swipe the top card away (flies right). */
  swipe: () => void;
  /** Reset animation state (tx, ty, flying). Use after removing a card without changing activeIndex. */
  reset: () => void;
}

export interface CardStackDotsProps {
  count: number;
  activeIndex: number;
  onDotPress: (index: number) => void;
  position?: CardStackDotsPosition;
  dotSize?: number;
  dotGap?: number;
  dotColor?: string;
  dotActiveOpacity?: number;
  dotInactiveOpacity?: number;
  glassIntensity?: number;
  glassTint?: 'light' | 'dark' | 'default';
  style?: StyleProp<ViewStyle>;
}
