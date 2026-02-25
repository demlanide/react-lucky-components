import Svg, { Circle } from 'react-native-svg';
import { SELECTION_ICON_SIZE } from './constants';

export interface RadioButtonProps {
  selected?: boolean;
  /** Stroke / fill colour when selected. @default '#B2F549' */
  color?: string;
  /** Stroke colour when unselected. @default '#C7C7CC' */
  inactiveColor?: string;
  size?: number;
}

export function RadioButton({
  selected = false,
  color = '#B2F549',
  inactiveColor = '#C7C7CC',
  size = SELECTION_ICON_SIZE,
}: RadioButtonProps) {
  const strokeWidth = 1.5;
  const outerRadius = size / 2 - strokeWidth;
  const center = size / 2;

  if (selected) {
    return (
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={center}
          cy={center}
          r={outerRadius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle cx={center} cy={center} r={size * 0.25} fill={color} />
      </Svg>
    );
  }

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle
        cx={center}
        cy={center}
        r={outerRadius}
        stroke={inactiveColor}
        strokeWidth={strokeWidth}
        fill="none"
      />
    </Svg>
  );
}
