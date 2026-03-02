import type { StyleProp, ViewStyle } from 'react-native';

export interface FadingEdgeProps {
  /** Which edge of the container this gradient fades from */
  position: 'top' | 'bottom';
  /** Height of the gradient overlay in px (default: 28) */
  height?: number;
  /** Gradient color (default: '#000000') */
  color?: string;
  /** Max opacity at the opaque end of the gradient (default: 0.12) */
  opacity?: number;
  /** Additional styles — use for positioning (top/bottom offsets, zIndex) */
  style?: StyleProp<ViewStyle>;
}
