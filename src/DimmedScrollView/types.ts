import type { ScrollViewProps, StyleProp, ViewStyle } from 'react-native';

export interface DimmedScrollViewProps extends ScrollViewProps {
  /** Style for the outer wrapper that holds the ScrollView and dim overlays */
  containerStyle?: StyleProp<ViewStyle>;
  /** Show the top dim overlay (or left dim when horizontal) */
  showTopDim?: boolean;
  /** Show the bottom dim overlay (or right dim when horizontal) */
  showBottomDim?: boolean;
  /** Height of the top dim in vertical mode, or width of the left dim in horizontal mode */
  topDimHeight?: number;
  /** Height of the bottom dim in vertical mode, or width of the right dim in horizontal mode */
  bottomDimHeight?: number;
  /** Shared dim color for both overlays */
  dimColor?: string;
  /** Opacity at the top/left edge of the first gradient */
  topDimOpacity?: number;
  /** Opacity at the bottom/right edge of the second gradient */
  bottomDimOpacity?: number;
}
