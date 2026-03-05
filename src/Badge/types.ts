import type { ReactNode } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

export type BadgeVariant = 'primary' | 'invers' | 'positive' | 'negative';

export interface BadgeProps {
  /** Badge text or custom content */
  children: ReactNode;
  /** Visual style variant */
  variant?: BadgeVariant;
  /** Element rendered before the label */
  iconLeft?: ReactNode;
  /** Element rendered after the label */
  iconRight?: ReactNode;
  /** Optional container style overrides */
  style?: StyleProp<ViewStyle>;
  /** Optional text style overrides for the label */
  textStyle?: StyleProp<TextStyle>;
}
