/**
 * Tab bar icons (matching Figma node 27-746)
 * Icons use soft/rounded corners per design.
 */

import React from 'react';
import Svg, { Path, Circle as SvgCircle } from 'react-native-svg';

/** Diamond / rhombus with soft rounded corners – "Group" tab (radius ~4) */
export const GroupTabIcon = ({ color, size }: { color: string; size: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M2 12L9.17 4.83Q12 2 14.83 4.83L19.17 9.17Q22 12 19.17 14.83L14.83 19.17Q12 22 9.17 19.17L4.83 14.83Q2 12 4.83 9.17L2 12Z"
      fill={color}
    />
  </Svg>
);

/** Filled circle – "Activity" tab (already round) */
export const ActivityTabIcon = ({ color, size }: { color: string; size: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <SvgCircle cx="12" cy="12" r="10" fill={color} />
  </Svg>
);

/** Triangle with soft rounded corners – "Account" tab (radius ~3.5) */
export const AccountTabIcon = ({ color, size }: { color: string; size: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M13.73 5.84L21.27 18.16Q23 21 19.5 21H4.5Q1 21 2.73 18.16L10.27 5.84Q12 3 13.73 5.84Z"
      fill={color}
    />
  </Svg>
);
