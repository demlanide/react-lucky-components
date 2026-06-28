import type { ReactNode } from 'react';
import type {
  ImageSourcePropType,
  StyleProp,
  ViewStyle,
} from 'react-native';
import type { PickerItem } from '../Picker/types';

export type ListCellTrailingPreset =
  | 'switch'
  | 'navigation'
  | 'selector'
  | 'text'
  | 'radio'
  | 'checkbox'
  | 'none';

export type ListCellTrailing = ListCellTrailingPreset | ReactNode;

export interface ListCellProps {
  /** Primary label. When provided the component renders as a full list-cell row. */
  title?: string;
  /** Secondary label shown below the title. Pass a string for text or a ReactNode (e.g. Badge). */
  subtitle?: ReactNode;
  /** Leading content. Can be a ReactNode or an ImageSourcePropType. */
  leading?: ReactNode | ImageSourcePropType;
  /** Leading image (44 x 44, rounded 6 px) */
  image?: ImageSourcePropType;
  /** Style applied to the outer container in list-cell mode */
  style?: StyleProp<ViewStyle>;
  /** Disables interaction and lowers opacity */
  disabled?: boolean;
  /** Forwarded to the root Pressable */
  testID?: string;

  /**
   * Determines the trailing (right-side) accessory of the list cell.
   *
   * - `'switch'`     - animated toggle switch (default)
   * - `'navigation'` - optional detail text + chevron arrow
   * - `'selector'`   - selected item label + chevron; opens Picker in modal when pressed
   * - `'text'`       - detail text only (no chevron)
   * - `'radio'`      - radio button
   * - `'checkbox'`   - checkbox
   * - `'none'`       - no trailing accessory
   * - `ReactNode`    - custom trailing element rendered as-is
   *
   * Defaults to `'none'` when `title` is provided.
   * When no `title` is provided the component renders as a standalone
   * toggle with `'switch'` trailing by default.
   *
   * @default 'none' for titled cells, 'switch' for standalone toggle cells
   */
  trailing?: ListCellTrailing;

  /** Whether the switch is on */
  value?: boolean;
  /** Called with the new value when the switch is toggled */
  onValueChange?: (value: boolean) => void;
  /** Track colour when on. @default '#B2F549' (brand green) */
  activeTrackColor?: string;
  /** Track colour when off. @default colors.gray300 */
  inactiveTrackColor?: string;
  /** Knob colour. @default colors.white */
  thumbColor?: string;

  /** Detail text shown before the chevron (trailing='navigation' | 'text') */
  detail?: string;
  /** Called when the cell is pressed (all non-switch/non-selector trailing modes, including custom trailing nodes) */
  onPress?: () => void;

  /** Whether the radio/checkbox is selected (trailing='radio' | 'checkbox') */
  selected?: boolean;

  /** Hides the trailing chevron in the `mini` variant (e.g. when the cell isn't navigable). @default false */
  hideChevron?: boolean;

  /** Options for the Picker (trailing='selector'); required when trailing is 'selector' */
  items?: PickerItem[];
  /** Currently selected value (trailing='selector') */
  selectedValue?: string;
  /** Called when the user selects and saves in the Picker (trailing='selector') */
  onSelectValue?: (value: string) => void;
  /** Header title for the Picker modal. @default title or 'Select' */
  pickerTitle?: string;
  /** Placeholder for the search field in the Picker modal. @default 'Search' */
  pickerSearchPlaceholder?: string;
  /** Rendered behind the Picker inside the modal (e.g. a decorative background element) */
  pickerBackground?: ReactNode;
  /** Fade element rendered right below the picker header (e.g. LinearGradient). */
  pickerTopFade?: ReactNode;

  variant?: 'classic' | 'mini';
}

/** @deprecated Use `ListCellProps` instead. */
export type SwitchProps = ListCellProps;
