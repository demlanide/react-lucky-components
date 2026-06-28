import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { PickerItem } from '../Picker/types';

export interface SelectProps {
  /** List of selectable options */
  items: PickerItem[];
  /** Currently selected value */
  selectedValue?: string;
  /** Called with the new value when selection changes */
  onValueChange?: (value: string) => void;
  /** Floating placeholder text (e.g. "Currency") */
  placeholder?: string;
  /** Show red asterisk after placeholder */
  required?: boolean;
  /** Helper text shown below the field */
  helperText?: string;
  /** Error text — highlights border red */
  errorText?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Title shown in the bottom sheet header */
  sheetTitle?: string;
  /** Show search field in the sheet. @default true */
  searchable?: boolean;
  /** Placeholder for the search field */
  searchPlaceholder?: string;
  /** Show Save button in the sheet. @default true */
  showSave?: boolean;
  /** Style for the outer container */
  containerStyle?: StyleProp<ViewStyle>;
  /** Style for the input wrapper */
  inputWrapperStyle?: StyleProp<ViewStyle>;
  /** Forwarded to the root View */
  testID?: string;
  /** Close the modal when the value changes */
  closeModalOnValueChange?: boolean;
  /**
   * Render a custom trigger in place of the default Input field. Receives `open`
   * to show the bottom sheet, plus the current selected label and disabled state.
   * When omitted, the default Input-with-chevron trigger is rendered.
   */
  renderTrigger?: (props: {
    open: () => void;
    selectedLabel: string;
    disabled: boolean;
  }) => ReactNode;
}
