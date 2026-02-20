import { useCallback } from 'react';
import { View } from 'react-native';
import { SwitchTrack } from '../ListCell/SwitchTrack';
import { useSwitchAnimation } from '../ListCell/useSwitchAnimation';
import {
  DEFAULT_ACTIVE_TRACK_COLOR,
  DEFAULT_INACTIVE_TRACK_COLOR,
  DEFAULT_THUMB_COLOR,
} from '../ListCell/constants';
import {
  Card,
  ContentBackground,
  ContentPadding,
  Header,
  HeaderLeading,
  SubtitleText,
  TitleText,
} from './styles';
import type { ToggleSectionProps } from './types';

export function ToggleSection({
  title,
  subtitle,
  value,
  onValueChange,
  visibleWhen = 'on',
  children,
  disabled = false,
  style,
  testID,
  activeTrackColor = DEFAULT_ACTIVE_TRACK_COLOR,
  inactiveTrackColor = DEFAULT_INACTIVE_TRACK_COLOR,
  thumbColor = DEFAULT_THUMB_COLOR,
}: ToggleSectionProps) {
  const contentVisible = visibleWhen === 'on' ? value : !value;

  /* ── Switch animation (reused from ListCell) ──────────────────── */
  const { translateX, trackBg, indicatorOpacity, circleOpacity } =
    useSwitchAnimation(value, { activeTrackColor, inactiveTrackColor });

  /* ── Toggle handler ───────────────────────────────────────────── */
  const handleToggle = useCallback(() => {
    if (!disabled) onValueChange(!value);
  }, [disabled, onValueChange, value]);

  return (
    <Card style={style} testID={testID}>
      <Header
        onPress={handleToggle}
        disabled={disabled}
        $disabled={disabled}
        accessibilityRole="switch"
        accessibilityState={{ checked: value, disabled }}
      >
        <HeaderLeading>
          <TitleText numberOfLines={1}>{title}</TitleText>
          {subtitle != null && (
            <SubtitleText numberOfLines={2}>{subtitle}</SubtitleText>
          )}
        </HeaderLeading>
        <SwitchTrack
          trackBg={trackBg}
          translateX={translateX}
          indicatorOpacity={indicatorOpacity}
          circleOpacity={circleOpacity}
          thumbColor={thumbColor}
          disabled={disabled}
        />
      </Header>
      {contentVisible && (
        <View>
          <ContentPadding>
            <ContentBackground>{children}</ContentBackground>
          </ContentPadding>
        </View>
      )}
    </Card>
  );
}
