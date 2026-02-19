import type { ReactNode } from 'react';
import type { StyleProp, TextInputProps, TextStyle, ViewStyle } from 'react-native';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  /** When true, a red asterisk is shown after the placeholder (in floating placeholder) */
  required?: boolean;
  /** Helper text shown below the field when there is no error */
  helperText?: string;
  /** Error text shown below the field and highlights the border in red */
  errorText?: string;
  /** Element rendered on the right side of the input (e.g. chevron icon) */
  rightIcon?: ReactNode;
  /** Style for the outer container */
  containerStyle?: StyleProp<ViewStyle>;
  /** Style for the input shell (border + background) */
  inputWrapperStyle?: StyleProp<ViewStyle>;
  /** Style for the native TextInput */
  inputStyle?: StyleProp<TextStyle>;
  /** Disabled state */
  disabled?: boolean;
}
