import Svg, { Path } from 'react-native-svg';
import type { IconRenderer } from '../types';

export const chevronLeftIcon: IconRenderer = ({
  width,
  height,
  color,
  strokeWidth,
  ...svgProps
}) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Path
      d="M15 6L9 12L15 18"
      stroke={color}
      strokeWidth={strokeWidth ?? 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const chevronLeftCompactIcon: IconRenderer = ({
  width,
  height,
  color,
  strokeWidth,
  ...svgProps
}) => (
  <Svg width={width} height={height} viewBox="0 0 9 15" fill="none" {...svgProps}>
    <Path
      d="M7.5 0.75L0.75 7.5L7.5 14.25"
      stroke={color}
      strokeWidth={strokeWidth ?? 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const chevronRightIcon: IconRenderer = ({
  width,
  height,
  color,
  strokeWidth,
  ...svgProps
}) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Path
      d="M9 6L15 12L9 18"
      stroke={color}
      strokeWidth={strokeWidth ?? 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const chevronUpIcon: IconRenderer = ({
  width,
  height,
  color,
  strokeWidth,
  ...svgProps
}) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Path
      d="M6 15L12 9L18 15"
      stroke={color}
      strokeWidth={strokeWidth ?? 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const chevronDownIcon: IconRenderer = ({
  width,
  height,
  color,
  strokeWidth,
  ...svgProps
}) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Path
      d="M6 9L12 15L18 9"
      stroke={color}
      strokeWidth={strokeWidth ?? 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const chevronSolidDownIcon: IconRenderer = ({
  width,
  height,
  color,
  strokeWidth,
  ...svgProps
}) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Path
      d="M18 9.5L12 15.5L6 9.5H18Z"
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth ?? 2}
      strokeLinejoin="round"
    />
  </Svg>
);

export const openIcon: IconRenderer = ({
  width,
  height,
  color,
  strokeWidth,
  ...svgProps
}) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Path
      d="M5 19L18 6M18 6V18.48M18 6H5.52"
      stroke={color}
      strokeWidth={strokeWidth ?? 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const closeIcon: IconRenderer = ({
  width,
  height,
  color,
  strokeWidth,
  ...svgProps
}) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Path
      d="M7 17.486L12.243 12.243L17.486 17.486M17.486 7L12.242 12.243L7 7"
      stroke={color}
      strokeWidth={strokeWidth ?? 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
