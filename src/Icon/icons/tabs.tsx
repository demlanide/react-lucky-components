import Svg, { Circle, Path } from 'react-native-svg';
import type { IconRenderer } from '../types';

export const tabGroupIcon: IconRenderer = ({ width, height, color, ...svgProps }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Path
      d="M2 12L9.17 4.83Q12 2 14.83 4.83L19.17 9.17Q22 12 19.17 14.83L14.83 19.17Q12 22 9.17 19.17L4.83 14.83Q2 12 4.83 9.17L2 12Z"
      fill={color}
    />
  </Svg>
);

export const tabActivityIcon: IconRenderer = ({ width, height, color, ...svgProps }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Circle cx="12" cy="12" r="10" fill={color} />
  </Svg>
);

export const tabAccountIcon: IconRenderer = ({ width, height, color, ...svgProps }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Path
      d="M13.73 5.84L21.27 18.16Q23 21 19.5 21H4.5Q1 21 2.73 18.16L10.27 5.84Q12 3 13.73 5.84Z"
      fill={color}
    />
  </Svg>
);

export const tabFriendsIcon: IconRenderer = ({ width, height, color, ...svgProps }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...svgProps}>
    <Circle cx="12" cy="12" r="10" fill={color} />
  </Svg>
);
