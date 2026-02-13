import React from 'react';
import {
  Pressable,
  Text,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '../theme';
import { styles } from './styles';
import { SwitchTrack } from './SwitchTrack';
import { useSwitchAnimation } from './useSwitchAnimation';

export interface SwitchProps {
  /* ── Toggle props ─────────────────────────────────────────────── */

  /** Whether the switch is on */
  value?: boolean;
  /** Called with the *new* value when the switch is toggled */
  onValueChange?: (value: boolean) => void;
  /** Track colour when on. @default '#B2F549' (brand green) */
  activeTrackColor?: string;
  /** Track colour when off. @default colors.gray300 */
  inactiveTrackColor?: string;
  /** Knob colour. @default colors.white */
  thumbColor?: string;
  /** Disables interaction and lowers opacity */
  disabled?: boolean;
  /** Forwarded to the root Pressable */
  testID?: string;

  /* ── List-cell props (all optional — omit for standalone toggle) ── */

  /** Primary label. When provided the switch renders as a full list cell row. */
  title?: string;
  /** Secondary label shown below the title */
  subtitle?: string;
  /** Leading image (44 × 44, rounded 6 px) */
  image?: ImageSourcePropType;
  /** Style applied to the outer container in list-cell mode */
  style?: StyleProp<ViewStyle>;
}

export function Switch({
  value = false,
  onValueChange,
  activeTrackColor = '#B2F549',
  inactiveTrackColor = colors.gray300,
  thumbColor = colors.white,
  disabled = false,
  testID,
  title,
  subtitle,
  image,
  style,
}: SwitchProps) {
  const { translateX, trackBg, indicatorOpacity } = useSwitchAnimation(
    value,
    { activeTrackColor, inactiveTrackColor }
  );

  const handlePress = () => {
    if (!disabled) onValueChange?.(!value);
  };

  const toggle = (
    <SwitchTrack
      trackBg={trackBg}
      translateX={translateX}
      indicatorOpacity={indicatorOpacity}
      thumbColor={thumbColor}
      disabled={disabled}
    />
  );

  if (!title) {
    return (
      <Pressable
        onPress={handlePress}
        disabled={disabled}
        testID={testID}
        accessibilityRole="switch"
        accessibilityState={{ checked: value, disabled }}
        hitSlop={8}
      >
        {toggle}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      testID={testID}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      style={[styles.cell, image == null && styles.cellNoLeadingImage, style]}
    >
      <View style={[styles.leading, image != null && styles.leadingWithImage]}>
        <View style={styles.titleGroup}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {subtitle != null && (
            <Text style={styles.subtitle} numberOfLines={2}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>

      {toggle}
    </Pressable>
  );
}
