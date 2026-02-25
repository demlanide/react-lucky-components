import type { SvgProps } from 'react-native-svg';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export const iconNames = [
  'tab-group',
  'tab-activity',
  'tab-account',
  'tab-friends',
  'chevron-left',
  'chevron-left-compact',
  'chevron-right',
  'chevron-down',
  'search',
  'calendar',
  'plus',
  'gear',
  'qr',
  'edit-photo',
] as const;

export type IconName = (typeof iconNames)[number];

type IconRendererProps = {
  width: number;
  height: number;
  color: string;
  strokeWidth?: number | string;
} & Omit<SvgProps, 'width' | 'height' | 'color' | 'strokeWidth'>;

type IconRenderer = (props: IconRendererProps) => JSX.Element;

const ICON_DEFAULT_SIZES: Record<IconName, { width: number; height: number }> = {
  'tab-group': { width: 24, height: 24 },
  'tab-activity': { width: 24, height: 24 },
  'tab-account': { width: 24, height: 24 },
  'tab-friends': { width: 24, height: 24 },
  'chevron-left': { width: 24, height: 24 },
  'chevron-left-compact': { width: 9, height: 15 },
  'chevron-right': { width: 24, height: 24 },
  'chevron-down': { width: 14, height: 8 },
  search: { width: 17, height: 17 },
  calendar: { width: 20, height: 20 },
  plus: { width: 16, height: 16 },
  gear: { width: 16, height: 16 },
  qr: { width: 16, height: 16 },
  'edit-photo': { width: 24, height: 24 },
};

const ICON_DEFAULT_COLORS: Record<IconName, string> = {
  'tab-group': '#2C2C2C',
  'tab-activity': '#2C2C2C',
  'tab-account': '#2C2C2C',
  'tab-friends': '#2C2C2C',
  'chevron-left': '#2C2C2C',
  'chevron-left-compact': '#2C2C2C',
  'chevron-right': '#2C2C2C',
  'chevron-down': '#738295',
  search: '#738295',
  calendar: '#738295',
  plus: '#2C2C2C',
  gear: '#2C2C2C',
  qr: '#2C2C2C',
  'edit-photo': '#FFFFFF',
};

const ICON_REGISTRY: Record<IconName, IconRenderer> = {
  'tab-group': ({ width, height, color, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
      <Path
        d="M2 12L9.17 4.83Q12 2 14.83 4.83L19.17 9.17Q22 12 19.17 14.83L14.83 19.17Q12 22 9.17 19.17L4.83 14.83Q2 12 4.83 9.17L2 12Z"
        fill={color}
      />
    </Svg>
  ),
  'tab-activity': ({ width, height, color, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
      <Circle cx="12" cy="12" r="10" fill={color} />
    </Svg>
  ),
  'tab-account': ({ width, height, color, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
      <Path
        d="M13.73 5.84L21.27 18.16Q23 21 19.5 21H4.5Q1 21 2.73 18.16L10.27 5.84Q12 3 13.73 5.84Z"
        fill={color}
      />
    </Svg>
  ),
  'tab-friends': ({ width, height, color, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
      <Circle cx="12" cy="12" r="10" fill={color} />
    </Svg>
  ),
  'chevron-left': ({ width, height, color, strokeWidth, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
      <Path
        d="M15 18L9 12L15 6"
        stroke={color}
        strokeWidth={strokeWidth ?? 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  'chevron-left-compact': ({ width, height, color, strokeWidth, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 9 15" fill="none" {...svgProps}>
      <Path
        d="M7.5 0.75L0.75 7.5L7.5 14.25"
        stroke={color}
        strokeWidth={strokeWidth ?? 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  'chevron-right': ({ width, height, color, strokeWidth, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
      <Path
        d="M9 18L15 12L9 6"
        stroke={color}
        strokeWidth={strokeWidth ?? 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  'chevron-down': ({ width, height, color, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 14 8" fill="none" {...svgProps}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.37629 7.37629C7.18876 7.56376 6.93445 7.66907 6.66929 7.66907C6.40412 7.66907 6.14982 7.56376 5.96229 7.37629L0.305288 1.71929C0.209778 1.62704 0.133596 1.5167 0.0811869 1.39469C0.0287779 1.27269 0.00119157 1.14147 3.77564e-05 1.00869C-0.00111606 0.87591 0.0241859 0.744231 0.0744668 0.621335C0.124748 0.498438 0.199001 0.386786 0.292893 0.292893C0.386786 0.199 0.498438 0.124747 0.621334 0.0744663C0.744231 0.0241854 0.87591 -0.00111606 1.00869 3.77571e-05C1.14147 0.00119157 1.27269 0.0287779 1.39469 0.0811869C1.5167 0.133596 1.62704 0.209778 1.71929 0.305288L6.66929 5.25529L11.6193 0.305288C11.8079 0.12313 12.0605 0.0223355 12.3227 0.0246139C12.5849 0.0268924 12.8357 0.132061 13.0211 0.317469C13.2065 0.502877 13.3117 0.75369 13.314 1.01589C13.3162 1.27808 13.2154 1.53069 13.0333 1.71929L7.37629 7.37629Z"
        fill={color}
      />
    </Svg>
  ),
  search: ({ width, height, color, strokeWidth, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 17 17" fill="none" {...svgProps}>
      <Circle cx={7.5} cy={7.5} r={5.75} stroke={color} strokeWidth={strokeWidth ?? 1.5} />
      <Path
        d="M11.5 11.5L15 15"
        stroke={color}
        strokeWidth={strokeWidth ?? 1.5}
        strokeLinecap="round"
      />
    </Svg>
  ),
  calendar: ({ width, height, color, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 20 20" fill="none" {...svgProps}>
      <Path
        d="M6.5 1.5V4.5M13.5 1.5V4.5M2.5 7.5H17.5M4.5 3H15.5C16.6046 3 17.5 3.89543 17.5 5V16C17.5 17.1046 16.6046 18 15.5 18H4.5C3.39543 18 2.5 17.1046 2.5 16V5C2.5 3.89543 3.39543 3 4.5 3Z"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M6 11H6.01M10 11H10.01M14 11H14.01M6 14.5H6.01M10 14.5H10.01"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  ),
  plus: ({ width, height, color, strokeWidth, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 16 16" fill="none" {...svgProps}>
      <Path
        d="M8 2v12M2 8h12"
        stroke={color}
        strokeWidth={strokeWidth ?? 2}
        strokeLinecap="round"
      />
    </Svg>
  ),
  gear: ({ width, height, color, strokeWidth, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
      <Path
        d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        stroke={color}
        strokeWidth={strokeWidth ?? 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"
        stroke={color}
        strokeWidth={strokeWidth ?? 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  qr: ({ width, height, color, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 18 18" fill="none" {...svgProps}>
      <Rect x={1} y={1} width={5} height={5} stroke={color} strokeWidth={1.5} />
      <Rect x={12} y={1} width={5} height={5} stroke={color} strokeWidth={1.5} />
      <Rect x={1} y={12} width={5} height={5} stroke={color} strokeWidth={1.5} />
      <Rect x={9} y={9} width={2} height={2} fill={color} />
      <Rect x={13} y={10} width={1.5} height={1.5} fill={color} />
      <Rect x={10} y={13} width={1.5} height={1.5} fill={color} />
      <Rect x={14} y={14} width={2} height={2} fill={color} />
    </Svg>
  ),
  'edit-photo': ({ width, height, color, ...svgProps }) => (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
      <Path
        d="M6 3.5V7M4.25 5.25H7.75"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M4.25 9.5C4.25 8.95 4.7 8.5 5.25 8.5H8L9.2 6.75H14.8L16 8.5H18.75C19.3 8.5 19.75 8.95 19.75 9.5V17.25C19.75 17.8 19.3 18.25 18.75 18.25H5.25C4.7 18.25 4.25 17.8 4.25 17.25V9.5Z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 15.25C13.38 15.25 14.5 14.13 14.5 12.75C14.5 11.37 13.38 10.25 12 10.25C10.62 10.25 9.5 11.37 9.5 12.75C9.5 14.13 10.62 15.25 12 15.25Z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
};

export interface IconProps
  extends Omit<SvgProps, 'width' | 'height' | 'color' | 'strokeWidth'> {
  name: IconName;
  color?: string;
  size?: number;
  width?: number;
  height?: number;
  strokeWidth?: number | string;
}

export function Icon({
  name,
  color,
  size,
  width,
  height,
  strokeWidth,
  ...svgProps
}: IconProps) {
  const defaultSize = ICON_DEFAULT_SIZES[name];
  const resolvedWidth = size ?? width ?? defaultSize.width;
  const resolvedHeight = size ?? height ?? defaultSize.height;
  const resolvedColor = color ?? ICON_DEFAULT_COLORS[name];

  return ICON_REGISTRY[name]({
    width: resolvedWidth,
    height: resolvedHeight,
    color: resolvedColor,
    strokeWidth,
    ...svgProps,
  });
}
