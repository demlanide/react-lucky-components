import type { SvgProps } from 'react-native-svg';

export const iconNames = [
  'tab-group',
  'tab-activity',
  'tab-account',
  'tab-friends',
  'account-outline',
  'attachment-line',
  'bill',
  'check',
  'close',
  'edit',
  'edit-photo',
  'expand',
  'green-dot',
  'chevron-left',
  'chevron-up',
  'chevron-right',
  'chevron-down',
  'chevron-solid-down',
  'link',
  'location',
  'location-pin',
  'more',
  'open',
  'percent',
  'photo',
  'plus',
  'qr',
  'qr-code',
  'remove',
  'search',
  'send-fill',
  'settings',
  'stop-filled',
  'calendar',
  'gear',
  'restore',
  'enter',
  'lock',
  'reorder',
] as const;

export type IconName = (typeof iconNames)[number];

export type IconRendererProps = {
  width: number;
  height: number;
  color: string;
  strokeWidth?: number | string;
} & Omit<SvgProps, 'width' | 'height' | 'color' | 'strokeWidth'>;

export type IconRenderer = (props: IconRendererProps) => JSX.Element;

export interface IconProps
  extends Omit<SvgProps, 'width' | 'height' | 'color' | 'strokeWidth'> {
  name: IconName;
  color?: string;
  size?: number;
  width?: number;
  height?: number;
  strokeWidth?: number | string;
}
