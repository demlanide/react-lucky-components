import type { ImageSourcePropType, StyleProp, TextStyle, ViewStyle } from 'react-native';

export interface AlertProps {
  /** Primary heading text */
  title?: string;
  /** Secondary descriptive text shown below the title */
  description?: string;
  /** Decorative emoji displayed at the top-right corner of the card */
  emoji?: string;
  /** Optional image source */
  image?: ImageSourcePropType;
  /** Optional container style overrides */
  style?: StyleProp<ViewStyle>;
  /** Optional title text style overrides */
  titleStyle?: StyleProp<TextStyle>;
  /** Optional description text style overrides */
  descriptionStyle?: StyleProp<TextStyle>;
  /** Optional type of alert */
  type?: 'info' | 'error' | 'promo';
  /** Optional trailing action button (e.g. "Invite"). Sits right of the content. */
  action?: {
    label: string;
    onPress: () => void;
  };
}
