import React from 'react';
import {
  Image,
  Text,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { AVATAR_COLORS, DEFAULT_AVATAR_SIZE, FALLBACK_INITIALS } from './constants';
import { styles } from './styles';
import Svg, { Path } from 'react-native-svg';

const rombShape = require('./Shapes/romb.png');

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
  /** Optional initials style override. */
  textStyle?: StyleProp<TextStyle>;
  /** Fallback background color when no image is provided. */
  backgroundColor?: string;
  /** Fallback initials text color when no image is provided. */
  textColor?: string;
  /** Decorative shape treatment around avatar. */
  shapes?: AvatarShape;
  /** Shows a bottom-right edit badge for profile-photo updates. */
  canEdit?: boolean;
  /** When true, displays the name below the avatar. */
  withName?: boolean;
  /** When true, displays the email below the name. */
  withEmail?: boolean;
  /** Forwarded to root container. */
  testID?: string;
  /** Custom accessibility label. */
  accessibilityLabel?: string;
}

export function Avatar({
  imageSource: source,
  name,
  email,
  size = DEFAULT_AVATAR_SIZE,
  style,
  textStyle,
  backgroundColor = AVATAR_COLORS.background,
  textColor = AVATAR_COLORS.text,
  shapes,
  canEdit = false,
  withName = false,
  withEmail = false,
  testID,
  accessibilityLabel,
}: AvatarProps) {
  const initials = getAvatarInitials(name);
  const label = accessibilityLabel ?? (name ? `${name} avatar` : 'User avatar');
  const editIconSize = 20;
  const shapesMap = {
    romb: rombShape,
  };

  const showDetails = (withName && name) || (withEmail && email);

  const avatarNode = (
    <View
      testID={testID}
      accessibilityRole="image"
      accessibilityLabel={label}
      style={[
        styles.container,
        {
          width: size,
          height: size,
        },
        !showDetails && style,
      ]}
    >
      {shapes && (
        <>
          <Image
            source={shapesMap[shapes]}
            style={[
              styles.shape,
              {
                width: 108,
                height: 109,
                top: -36,
                right: -25,
                zIndex: 10,
              },
            ]}
            accessible={false}
          />
          <Image
            source={shapesMap[shapes]}
            style={[
              styles.shape,
              {
                width: 88,
                height: 89,
                left: -13,
                bottom: -13,
                zIndex: 10,
              },
            ]}
            accessible={false}
          />
        </>
      )}

      <View
        style={[
          styles.content,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor,
          },
        ]}
      >
        {source ? (
          <Image source={source} style={styles.image} />
        ) : (
          <Text
            style={[
              styles.initials,
              {
                fontSize: Math.max(12, Math.floor(size * 0.4)),
                color: textColor,
              },
              textStyle,
            ]}
            numberOfLines={1}
          >
            {initials}
          </Text>
        )}
      </View>

      {canEdit && (
        <View
          style={[
            styles.editBadge,
            {
              borderRadius: '100%',
              right: 10,
              bottom: 10,
              padding: 12,
            },
          ]}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          <EditPhotoIcon size={editIconSize} color={AVATAR_COLORS.editBadgeIcon} />
        </View>
      )}
    </View>
  );

  if (!showDetails) {
    return avatarNode;
  }

  return (
    <View style={[styles.wrapper, style]}>
      {avatarNode}
      {withName && name ? (
        <Text
          style={[styles.nameText, { fontSize: 32 }]}
          numberOfLines={1}
        >
          {name}
        </Text>
      ) : null}
      {withEmail && email ? (
        <Text
          style={[styles.emailText, { fontSize: 16 }]}
          numberOfLines={1}
        >
          {email}
        </Text>
      ) : null}
    </View>
  );
}

export function getAvatarInitials(name?: string): string {
  if (name == null || name.trim().length === 0) {
    return FALLBACK_INITIALS;
  }

  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }

  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

function EditPhotoIcon({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 3.5V7M4.25 5.25H7.75"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M4.25 9.5C4.25 8.95 4.7 8.5 5.25 8.5H8L9.2 6.75H14.8L16 8.5H18.75C19.3 8.5 19.75 8.95 19.75 9.5V17.25C19.75 17.8 19.3 18.25 18.75 18.25H5.25C4.7 18.25 4.25 17.8 4.25 17.25V9.5Z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 15.25C13.38 15.25 14.5 14.13 14.5 12.75C14.5 11.37 13.38 10.25 12 10.25C10.62 10.25 9.5 11.37 9.5 12.75C9.5 14.13 10.62 15.25 12 15.25Z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
