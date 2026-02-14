import React from 'react';
import {
  Image,
  Pressable,
  Text,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '../theme';
import { Chevron } from './Chevron';
import { styles } from './styles';
import { SwitchTrack } from './SwitchTrack';
import { useSwitchAnimation } from './useSwitchAnimation';

/* ── Props ──────────────────────────────────────────────────────────── */

export interface ListCellProps {
  /* ── Common props ─────────────────────────────────────────────── */

  /** Primary label. When provided the component renders as a full list-cell row. */
  title?: string;
  /** Secondary label shown below the title */
  subtitle?: string;
  /** Leading image (44 × 44, rounded 6 px) */
  image?: ImageSourcePropType;
  /** Style applied to the outer container in list-cell mode */
  style?: StyleProp<ViewStyle>;
  /** Disables interaction and lowers opacity */
  disabled?: boolean;
  /** Forwarded to the root Pressable */
  testID?: string;

  /* ── Trailing accessory ───────────────────────────────────────── */

  /**
   * Determines the trailing (right-side) accessory of the list cell.
   *
   * - `'switch'`     — animated toggle switch (default)
   * - `'navigation'` — optional detail text + chevron arrow
   *
   * When no `title` is provided the component always renders as a
   * standalone toggle regardless of this prop.
   *
   * @default 'switch'
   */
  trailing?: 'switch' | 'navigation';

  /* ── Switch trailing props ────────────────────────────────────── */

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

  /* ── Navigation trailing props ─────────────────────────────────── */

  /** Detail text shown before the chevron (trailing='navigation') */
  detail?: string;
  /** Called when the cell is pressed (trailing='navigation') */
  onPress?: () => void;
}

/* ── Component ──────────────────────────────────────────────────────── */

export function ListCell({
  // Common
  title,
  subtitle,
  image,
  style,
  disabled = false,
  testID,
  // Trailing
  trailing: trailingProp = 'switch',
  // Switch
  value = false,
  onValueChange,
  activeTrackColor = '#B2F549',
  inactiveTrackColor = colors.gray300,
  thumbColor = colors.white,
  // Navigation
  detail,
  onPress,
}: ListCellProps) {
  const trailing = trailingProp;

  // Hook is called unconditionally (rules of hooks) — result is
  // simply ignored when trailing !== 'switch'.
  const { translateX, trackBg, indicatorOpacity } = useSwitchAnimation(
    value,
    { activeTrackColor, inactiveTrackColor }
  );

  const switchToggle = (
    <SwitchTrack
      trackBg={trackBg}
      translateX={translateX}
      indicatorOpacity={indicatorOpacity}
      thumbColor={thumbColor}
      disabled={disabled}
    />
  );

  /* ── Standalone toggle (no title) ─────────────────────────────── */

  if (!title) {
    return (
      <Pressable
        onPress={() => {
          if (!disabled) onValueChange?.(!value);
        }}
        disabled={disabled}
        testID={testID}
        accessibilityRole="switch"
        accessibilityState={{ checked: value, disabled }}
        hitSlop={8}
      >
        {switchToggle}
      </Pressable>
    );
  }

  /* ── List cell ────────────────────────────────────────────────── */

  const isSwitch = trailing === 'switch';

  const handlePress = () => {
    if (disabled) return;
    if (isSwitch) {
      onValueChange?.(!value);
    } else {
      onPress?.();
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      testID={testID}
      accessibilityRole={isSwitch ? 'switch' : 'button'}
      accessibilityState={
        isSwitch ? { checked: value, disabled } : { disabled }
      }
      style={[
        styles.cell,
        !isSwitch && disabled && styles.cellDisabled,
        style,
      ]}
    >
      {/* Leading: optional image + title / subtitle */}
      <View style={[styles.leading, image != null && styles.leadingWithImage]}>
        {image != null && (
          <View style={styles.imageWrapper}>
            <Image source={image} style={styles.image} />
          </View>
        )}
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

      {/* Trailing accessory */}
      {isSwitch ? (
        switchToggle
      ) : (
        <View style={styles.trailingNavigation}>
          {detail != null && (
            <Text style={styles.detail} numberOfLines={1}>
              {detail}
            </Text>
          )}
          <Chevron />
        </View>
      )}
    </Pressable>
  );
}

/* ── Backward-compatible aliases ────────────────────────────────────── */

/** @deprecated Use `ListCell` instead. Kept for backward compatibility. */
export const Switch = ListCell;
/** @deprecated Use `ListCellProps` instead. */
export type SwitchProps = ListCellProps;
