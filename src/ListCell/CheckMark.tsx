import Svg, { Path, Rect } from 'react-native-svg';
import { SELECTION_ICON_SIZE } from './constants';

export interface CheckMarkProps {
  selected?: boolean;
  /** Fill colour when selected. @default '#B2F549' */
  color?: string;
  /** Border colour when unselected. @default '#C7C7CC' */
  inactiveColor?: string;
  size?: number;
}

export function CheckMark({
  selected = false,
  color = '#B2F549',
  inactiveColor = '#C7C7CC',
  size = SELECTION_ICON_SIZE,
}: CheckMarkProps) {
  const inset = size * 0.0833;
  const innerSize = size - inset * 2;
  const borderRadius = 4;

  if (selected) {
    return (
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Rect
          x={inset}
          y={inset}
          width={innerSize}
          height={innerSize}
          rx={borderRadius}
          fill={color}
        />
        <Path
          d={`M${size * 0.3} ${size * 0.5} L${size * 0.45} ${size * 0.65} L${size * 0.7} ${size * 0.35}`}
          stroke="white"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </Svg>
    );
  }

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Rect
        x={inset}
        y={inset}
        width={innerSize}
        height={innerSize}
        rx={borderRadius}
        stroke={inactiveColor}
        strokeWidth={1.5}
        fill="none"
      />
    </Svg>
  );
}
