import type { ScrollViewProps, StyleProp, ViewStyle } from 'react-native';

export interface DimmedScrollViewProps extends ScrollViewProps {
  /** Style for the outer wrapper that holds the ScrollView and dim overlays */
  containerStyle?: StyleProp<ViewStyle>;
  /** Show the top dim overlay */
  showTopDim?: boolean;
  /** Show the bottom dim overlay */
  showBottomDim?: boolean;
  /** Height of the top dim overlay in px */
  topDimHeight?: number;
  /** Height of the bottom dim overlay in px */
  bottomDimHeight?: number;
  /** Shared dim color for both overlays */
  dimColor?: string;
  /** Opacity at the top edge of the top gradient */
  topDimOpacity?: number;
  /** Opacity at the bottom edge of the bottom gradient */
  bottomDimOpacity?: number;
}
