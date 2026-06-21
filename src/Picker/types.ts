import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface PickerItem {
  /** Primary label displayed in the row (e.g. "EUR · €") */
  label: string;
  /** Secondary label shown below the title (e.g. "Euro") */
  subtitle?: string;
  /** Unique value identifying this option */
  value: string;
  /**
   * Optional short label shown in a compact trigger (e.g. BigInput's detail pill).
   * Falls back to `value` when omitted. Does not affect the picker row, which uses `label`.
   */
  triggerLabel?: string;
  /** Additional properties */
  [key: string]: unknown;
}

export interface PickerProps {
  /** List of selectable options */
  items: PickerItem[];
  /** Currently selected value */
  selectedValue?: string;
  /** Called with the new value when the user taps an item */
  onValueChange?: (value: string) => void;
  /** Show the search field above the list. @default true */
  searchable?: boolean;
  /** Placeholder for the search field. @default 'Search' */
  searchPlaceholder?: string;
  /** Header title. When provided with onBack, shows header with back chevron */
  title?: string;
  /** Called when the back chevron is pressed */
  onBack?: () => void;
  /** When provided, shows Save button; called with current selected value when pressed */
  onSave?: (value: string) => void;
  /** Style applied to the outer container */
  style?: StyleProp<ViewStyle>;
  /** Forwarded to the root View */
  testID?: string;
  /** Show the grabber. @default false */
  grabber?: boolean;
  /** When true, picker grows only to content height (up to a max cap). @default false */
  fitContent?: boolean;
  /** Keyboard inset passed by the parent (used for fit-content sheets). @default 0 */
  keyboardInset?: number;
  /** Maximum allowed picker height including header, list and save button. */
  maxHeight?: number;
  /** Element rendered as a fade strip right below the header (e.g. LinearGradient). */
  topFade?: ReactNode;
  /** Rendered behind the header content (clipped to header area) to give it an opaque decorative background. */
  background?: ReactNode;
  /**
   * Background colour for the TopOverlay (title + search area).
   * When provided and no `topFade` is given, a matching gradient fade is rendered below the title.
   */
  headerBackgroundColor?: string;
}
