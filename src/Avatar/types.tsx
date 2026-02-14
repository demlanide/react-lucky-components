import {
    ImageSourcePropType,
    StyleProp,
    ViewStyle
} from 'react-native';

export type AvatarShape = 'romb';

export interface AvatarProps {
  /** Avatar image source. When omitted, initials are shown. */
  imageSource?: ImageSourcePropType;
  /** Name used to derive initials and accessibility label. */
  name?: string;
  /** Email address to display below the name. */
  email?: string;
  /** Avatar diameter in pixels. */
  size?: number;
  /** Optional container style override. */
  style?: StyleProp<ViewStyle>;
  /** Fallback background color when no image is provided. */
  backgroundColor?: string;
  /** Fallback initials text color when no image is provided. */
  textColor?: string;
  /** Decorative shape treatment around avatar. */
  shapes?: AvatarShape;
  /** Shows a bottom-right edit badge for profile-photo updates. */
  canEdit?: boolean;
  /** Forwarded to root container. */
  testID?: string;
  /** Custom accessibility label. */
  accessibilityLabel?: string;
}