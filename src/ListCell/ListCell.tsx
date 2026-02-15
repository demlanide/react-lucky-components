import { Chevron } from './Chevron';
import {
  CellPressable,
  DetailText,
  ImageWrapper,
  Leading,
  LeadingImage,
  SubtitleText,
  TitleGroup,
  TitleText,
  TrailingNavigation,
} from './styles';
import { SwitchTrack } from './SwitchTrack';
import type { ListCellProps } from './types';
import { useSwitchAnimation } from './useSwitchAnimation';
import {
  createListCellPressHandler,
  getListCellAccessibilityState,
} from './utilities';
import {
  DEFAULT_ACTIVE_TRACK_COLOR,
  DEFAULT_INACTIVE_TRACK_COLOR,
  DEFAULT_LIST_CELL_TRAILING,
  DEFAULT_THUMB_COLOR
} from './constants';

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
  trailing = DEFAULT_LIST_CELL_TRAILING,
  // Switch
  value = false,
  onValueChange,
  activeTrackColor = DEFAULT_ACTIVE_TRACK_COLOR,
  inactiveTrackColor = DEFAULT_INACTIVE_TRACK_COLOR,
  thumbColor = DEFAULT_THUMB_COLOR,
  // Navigation
  detail,
  onPress,
}: ListCellProps) {
  // Hook is called unconditionally (rules of hooks) - result is
  // simply ignored when trailing !== 'switch'.
  const { translateX, trackBg, indicatorOpacity, circleOpacity } =
    useSwitchAnimation(value, { activeTrackColor, inactiveTrackColor });

  const switchToggle = (
    <SwitchTrack
      trackBg={trackBg}
      translateX={translateX}
      indicatorOpacity={indicatorOpacity}
      circleOpacity={circleOpacity}
      thumbColor={thumbColor}
      disabled={disabled}
    />
  );

  /* ── List cell ────────────────────────────────────────────────── */

  const isSwitch = trailing === 'switch';
  const handlePress = createListCellPressHandler({
    disabled,
    isSwitchTrailing: isSwitch,
    value,
    onValueChange,
    onPress,
  });
  const accessibilityState = getListCellAccessibilityState({
    isSwitchTrailing: isSwitch,
    value,
    disabled,
  });

  return (
    <CellPressable
      onPress={handlePress}
      disabled={disabled}
      testID={testID}
      accessibilityRole={isSwitch ? 'switch' : 'button'}
      accessibilityState={accessibilityState}
      $dimmed={!isSwitch && disabled}
      style={style}
    >
      {/* Leading: optional image + title / subtitle */}
      <Leading $withImage={image != null}>
        {image != null && (
          <ImageWrapper>
            <LeadingImage source={image} />
          </ImageWrapper>
        )}
        <TitleGroup>
          <TitleText numberOfLines={1}>
            {title}
          </TitleText>
          {subtitle != null && (
            <SubtitleText numberOfLines={2}>
              {subtitle}
            </SubtitleText>
          )}
        </TitleGroup>
      </Leading>

      {/* Trailing accessory */}
      {isSwitch ? (
        switchToggle
      ) : (
        <TrailingNavigation>
          {detail != null && (
            <DetailText numberOfLines={1}>
              {detail}
            </DetailText>
          )}
          <Chevron />
        </TrailingNavigation>
      )}
    </CellPressable>
  );
}
