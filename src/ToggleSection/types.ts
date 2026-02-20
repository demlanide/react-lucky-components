import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface ToggleSectionProps {
  /** Primary label displayed in the header row */
  title: string;
  /** Secondary label below the title */
  subtitle?: string;
  /** Whether the switch is on (controlled) */
  value: boolean;
  /** Called with the new boolean when the switch is toggled */
  onValueChange: (value: boolean) => void;
  /**
   * Controls when the content area is revealed.
   *
   * - `'on'`  — content visible when switch is ON (default)
   * - `'off'` — content visible when switch is OFF
   *
   * @default 'on'
   */
  visibleWhen?: 'on' | 'off';
  /** Content rendered inside the collapsible area */
  children?: ReactNode;
  /** Disables the switch and dims the header */
  disabled?: boolean;
  /** Style applied to the outer card container */
  style?: StyleProp<ViewStyle>;
  /** Forwarded as testID to the root View */
  testID?: string;
  /** Track colour when on.  @default '#B2F549' */
  activeTrackColor?: string;
  /** Track colour when off. @default '#738295' */
  inactiveTrackColor?: string;
  /** Knob colour. @default '#FFFFFF' */
  thumbColor?: string;
}
