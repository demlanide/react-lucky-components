import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export type DatePickerMode = 'single' | 'range';

export interface DateRangeValue {
  startDate?: string;
  endDate?: string;
}

export type DatePickerValue = string | DateRangeValue;

export interface DatePickerProps {
  /** Selection mode. @default 'single' */
  mode?: DatePickerMode;
  /** Selected value — ISO `YYYY-MM-DD` string for single, or `{ startDate, endDate }` for range. */
  value?: DatePickerValue;
  /** Called when selection changes. */
  onChange?: (value: DatePickerValue) => void;
  /** Earliest selectable date (inclusive), ISO `YYYY-MM-DD`. */
  minDate?: string;
  /** Latest selectable date (inclusive), ISO `YYYY-MM-DD`. */
  maxDate?: string;
  /** Floating placeholder text (e.g. "Date"). */
  placeholder?: string;
  /** Show red asterisk after placeholder. */
  required?: boolean;
  /** Helper text shown below the field. */
  helperText?: string;
  /** Error text — highlights border red. */
  errorText?: string;
  /** Disabled state — field is not pressable. */
  disabled?: boolean;
  /** Label for the modal's confirm button. @default 'Save' */
  saveLabel?: string;
  /** Label for the modal's clear button, shown only when a value is selected. @default 'Clear' */
  clearLabel?: string;
  /** Style for the outer container. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Style for the input wrapper. */
  inputWrapperStyle?: StyleProp<ViewStyle>;
  /** Forwarded to the root pressable. */
  testID?: string;
  /** Custom trigger element. When provided, replaces the default input field. Receives the formatted display label and the open handler. */
  renderTrigger?: (label: string, onPress: () => void) => ReactNode;
}
