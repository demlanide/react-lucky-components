import type { StyleProp, TextStyle, TouchableOpacityProps } from 'react-native';

export type ButtonVariant = 'primary';

export interface ButtonProps extends Omit<TouchableOpacityProps, 'children'> {
  /** Button label text */
  children: string;
  /** Visual style variant. Currently only `primary` is supported. */
  variant?: ButtonVariant;
  /** Optional text style overrides for the label */
  textStyle?: StyleProp<TextStyle>;
}
