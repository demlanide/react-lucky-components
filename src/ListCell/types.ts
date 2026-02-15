import type {
  ImageSourcePropType,
  StyleProp,
  ViewStyle,
} from 'react-native';

export type ListCellTrailing = 'switch' | 'navigation';

export interface ListCellProps {
  /** Primary label. When provided the component renders as a full list-cell row. */
  title?: string;
  /** Secondary label shown below the title */
  subtitle?: string;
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
   *
   * When no `title` is provided the component always renders as a
   * standalone toggle regardless of this prop.
   *
   * @default 'switch'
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

  /** Detail text shown before the chevron (trailing='navigation') */
  detail?: string;
  /** Called when the cell is pressed (trailing='navigation') */
  onPress?: () => void;
}

/** @deprecated Use `ListCellProps` instead. */
export type SwitchProps = ListCellProps;
