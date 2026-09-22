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
  /** Fallback secondary text color when no image is provided. */
  secondaryTextColor?: string;
  /** Decorative shape treatment around avatar. */
  shapes?: AvatarShape;
  /** Called when the user taps the edit badge. Use this to open gallery/camera and then pass the selected image to your API. */
  onPhotoChange?: (imageUri: string) => void;
  /** Called when the user taps the name. When omitted the name is plain, non-interactive text. */
  onNamePress?: () => void;
  /** Forwarded to root container. */
  testID?: string;
  /** Custom accessibility label. */
  accessibilityLabel?: string;
  /** Whether to hide the name and email details. */
  noDetails?: boolean;
}