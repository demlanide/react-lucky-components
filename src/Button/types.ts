import type { ReactNode } from 'react';
import type { StyleProp, TextStyle, TouchableOpacityProps, ViewStyle } from 'react-native';

export type ButtonVariant = 'primary' | 'secondary';

export interface ButtonProps extends Omit<TouchableOpacityProps, 'children' | 'style'> {
  /** Button content */
  children: ReactNode;
  /** Visual style variant. Currently only `primary` is supported. */
  variant?: ButtonVariant;
  /** Full width button container */
  fullWidth?: boolean;
  /** Element rendered before the label/content */
  iconLeft?: ReactNode;
  /** Element rendered after the label/content */
  iconRight?: ReactNode;
  /** Optional container style overrides */
  style?: StyleProp<ViewStyle>;
  /** Optional text style overrides for the label */
  textStyle?: StyleProp<TextStyle>;
}
