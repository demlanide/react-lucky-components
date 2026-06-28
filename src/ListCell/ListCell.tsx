import { ReactNode, useCallback, useMemo, useState } from 'react';

import { CheckMark } from './CheckMark';
import { RadioButton } from './RadioButton';
import { PickerModal } from './PickerModal';
import {
  CellPressable,
  DetailText,
  ImageWrapper,
  Leading,
  LeadingImage,
  MiniCellPressable,
  MiniTitleText,
  SubtitleText,
  TitleGroup,
  TitleText,
  TrailingNavigation,
  TrailingSelection,
  TrailingText,
} from './styles';
import { SwitchTrack } from './SwitchTrack';
import type { ListCellProps, ListCellTrailingPreset } from './types';
import { useSwitchAnimation } from './useSwitchAnimation';
import {
  createListCellPressHandler,
  getListCellAccessibilityState,
} from './utilities';
import {
  DEFAULT_ACTIVE_TRACK_COLOR,
  DEFAULT_INACTIVE_TRACK_COLOR,
  DEFAULT_LIST_CELL_TRAILING,
  DEFAULT_STANDALONE_LIST_CELL_TRAILING,
  DEFAULT_THUMB_COLOR,
} from './constants';
import { colors } from '../theme';
import { Icon } from '../Icon';

const CLASSIC_VARIANT_STYLE = {
  backgroundColor: colors.white,
  borderRadius: 24,
  padding: 16,
  marginBottom: 8,
  marginHorizontal: 16,
} as const;

function isTrailingPreset(value: ListCellProps['trailing']): value is ListCellTrailingPreset {
  return (
    value === 'switch' ||
    value === 'navigation' ||
    value === 'selector' ||
    value === 'text' ||
    value === 'radio' ||
    value === 'checkbox' ||
    value === 'none'
  );
}

/* ── Component ──────────────────────────────────────────────────────── */

export function ListCell({
  // Common
  title,
  subtitle,
  leading,
  image,
  style,
  disabled = false,
  testID,
  // Trailing
  trailing,
  // Switch
  value = false,
  onValueChange,
  activeTrackColor = DEFAULT_ACTIVE_TRACK_COLOR,
  inactiveTrackColor = DEFAULT_INACTIVE_TRACK_COLOR,
  thumbColor = DEFAULT_THUMB_COLOR,
  // Navigation / Text
  detail,
  onPress,
  // Radio / Checkbox
  selected = false,
  hideChevron = false,
  // Selector
  items = [],
  selectedValue,
  onSelectValue,
  pickerTitle,
  pickerSearchPlaceholder = 'Search',
  pickerBackground,
  pickerTopFade,
  variant,
}: ListCellProps) {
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

  const cellStyle = variant === 'classic' ? [CLASSIC_VARIANT_STYLE, style] : style;

  /* ── List cell ────────────────────────────────────────────────── */

  const resolvedTrailing =
    title == null
      ? DEFAULT_STANDALONE_LIST_CELL_TRAILING
      : trailing ?? DEFAULT_LIST_CELL_TRAILING;

  const trailingPreset = isTrailingPreset(resolvedTrailing)
    ? resolvedTrailing
    : undefined;

  const isSwitch = trailingPreset === 'switch';
  const isSelector = trailingPreset === 'selector';
  const isText = trailingPreset === 'text';
  const isRadio = trailingPreset === 'radio';
  const isCheckbox = trailingPreset === 'checkbox';

  const [pickerVisible, setPickerVisible] = useState(false);
  const [draftSelectedValue, setDraftSelectedValue] = useState(selectedValue);

  const selectorDetail = useMemo(() => {
    if (!isSelector || items.length === 0) return undefined;
    const found = items.find((i) => i.value === selectedValue);
    return found?.label ?? 'Select…';
  }, [isSelector, items, selectedValue]);
  const displayDetail = isSelector ? detail ?? selectorDetail : detail;

  const handleSelectorPress = useCallback(() => {
    setDraftSelectedValue(selectedValue);
    setPickerVisible(true);
  }, [selectedValue]);
  const handlePickerBack = useCallback(() => setPickerVisible(false), []);
  const handlePickerValueChange = useCallback((v: string) => {
    setDraftSelectedValue(v);
    onSelectValue?.(v);
  }, []);
  const handlePickerSave = useCallback(
    (v: string) => {
      setPickerVisible(false);
      onSelectValue?.(v);
    },
    [onSelectValue],
  );

  const handlePress = createListCellPressHandler({
    disabled,
    isSwitchTrailing: isSwitch,
    isSelectorTrailing: isSelector,
    value,
    onValueChange,
    onPress,
    onSelectorPress: handleSelectorPress,
  });
  const accessibilityState = getListCellAccessibilityState({
    isSwitchTrailing: isSwitch,
    isSelectionTrailing: isRadio || isCheckbox,
    selected,
    value,
    disabled,
  });

  if (variant === 'mini') {
    return (
      <MiniCellPressable
        onPress={handlePress}
        disabled={disabled}
        testID={testID}
        style={style}
      >
        {leading && (leading as ReactNode)}
        {title != null && <MiniTitleText numberOfLines={1}>{title}</MiniTitleText>}
        {subtitle != null && (typeof subtitle === 'string' ? <MiniTitleText>{subtitle}</MiniTitleText> : subtitle)}
        {!hideChevron && <Icon name="chevron-right" size={16} color={colors.gray400} />}
      </MiniCellPressable>
    );
  }

  const hasTextSubtitle = typeof subtitle === 'string';

  /* ── Trailing accessory ───────────────────────────────────────── */

  const renderTrailing = () => {
    if (resolvedTrailing === 'none') return null;
    if (!trailingPreset) return resolvedTrailing as ReactNode;

    if (isSwitch) return switchToggle;

    if (isText) {
      return (
        <TrailingText>
          {displayDetail != null && (
            <DetailText numberOfLines={1}>{displayDetail}</DetailText>
          )}
        </TrailingText>
      );
    }

    if (isRadio) {
      return (
        <TrailingSelection>
          <RadioButton selected={selected} />
        </TrailingSelection>
      );
    }

    if (isCheckbox) {
      return (
        <TrailingSelection>
          <CheckMark selected={selected} />
        </TrailingSelection>
      );
    }

    return (
      <TrailingNavigation>
        {displayDetail != null && (
          <DetailText numberOfLines={1}>{displayDetail}</DetailText>
        )}
        <Icon name="chevron-right" size={24} color={colors.gray400} />
      </TrailingNavigation>
    );
  };

  const accessibilityRole = isSwitch
    ? 'switch'
    : isRadio
      ? 'radio'
      : isCheckbox
        ? 'checkbox'
        : 'button';

  return (
    <CellPressable
      onPress={handlePress}
      disabled={disabled}
      testID={testID}
      accessibilityRole={accessibilityRole}
      accessibilityState={accessibilityState}
      $dimmed={!isSwitch && disabled}
      style={cellStyle}
    >
      <Leading $withLeading={!!leading || !!image}>
        {image && (
          <ImageWrapper>
            <LeadingImage source={image} />
          </ImageWrapper>
        )}
        {leading && (leading as ReactNode)}
        <TitleGroup $hasTextSubtitle={hasTextSubtitle}>
          <TitleText numberOfLines={1}>{title}</TitleText>
          {subtitle != null &&
            (hasTextSubtitle ? (
              <SubtitleText numberOfLines={2}>{subtitle}</SubtitleText>
            ) : (
              subtitle
            ))}
        </TitleGroup>
      </Leading>

      {renderTrailing()}

      {isSelector && items.length > 0 && (
        <PickerModal
          visible={pickerVisible}
          items={items}
          selectedValue={draftSelectedValue}
          onValueChange={handlePickerValueChange}
          title={pickerTitle ?? title ?? 'Select'}
          onBack={handlePickerBack}
          onSave={handlePickerSave}
          searchPlaceholder={pickerSearchPlaceholder}
          background={pickerBackground}
          topFade={pickerTopFade}
        />
      )}
    </CellPressable>
  );
}
