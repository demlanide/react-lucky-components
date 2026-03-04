import type { StyleProp, TextInputProps, TextStyle, ViewStyle } from 'react-native';
import type { PickerItem } from '../Picker/types';

export interface BigInputProps extends Omit<TextInputProps, 'style'> {
  /** Top label text */
  title?: string;
  /** Applies numeric keyboard defaults and numeric-friendly width behavior */
  isNumeral?: boolean;
  /** Right-side detail value (for example currency symbol/code) */
  detail?: string;
  /** Options for changing detail (for example list of currencies) */
  detailChangeList?: PickerItem[];
  /** Called when detail changes */
  onDetailChange?: (value: string) => void;
  /** Title shown in detail picker sheet */
  detailPickerTitle?: string;
  /** Style for outer container */
  containerStyle?: StyleProp<ViewStyle>;
  /** Style for native TextInput */
  inputStyle?: StyleProp<TextStyle>;
  /** Style for underline */
  underlineStyle?: StyleProp<ViewStyle>;
}
