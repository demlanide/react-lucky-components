import { useCallback, useMemo, useState } from 'react';
import { Modal, View } from 'react-native';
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
  DEFAULT_THUMB_COLOR,
} from './constants';
import { Picker } from '../Picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
  // Selector
  items = [],
  selectedValue,
  onSelectValue,
  pickerTitle,
  pickerSearchPlaceholder = 'Search',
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
  const isSelector = trailing === 'selector';
  const [pickerVisible, setPickerVisible] = useState(false);
  const [draftSelectedValue, setDraftSelectedValue] = useState(selectedValue);

  const selectorDetail = useMemo(() => {
    if (!isSelector || items.length === 0) return undefined;
    const selected = items.find((i) => i.value === selectedValue);
    return selected?.label ?? 'Select…';
  }, [isSelector, items, selectedValue]);
  const displayDetail = isSelector ? detail ?? selectorDetail : detail;

  const handleSelectorPress = useCallback(() => {
    setDraftSelectedValue(selectedValue);
    setPickerVisible(true);
  }, [selectedValue]);
  const handlePickerBack = useCallback(() => setPickerVisible(false), []);
  const handlePickerValueChange = useCallback((value: string) => {
    setDraftSelectedValue(value);
    onSelectValue?.(value);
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
    value,
    disabled,
  });

  const insets = useSafeAreaInsets();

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
          {displayDetail != null && (
            <DetailText numberOfLines={1}>
              {displayDetail}
            </DetailText>
          )}
          <Chevron />
        </TrailingNavigation>
      )}

      {/* Picker modal (trailing='selector') */}
      {isSelector && items.length > 0 && (
        <Modal
          visible={pickerVisible}
          animationType="slide"
          presentationStyle="fullScreen"
          onRequestClose={handlePickerBack}
        >
          <View style={{ flex: 1, backgroundColor: '#FFF', paddingTop: insets.top }}>
            <Picker
              items={items}
              selectedValue={draftSelectedValue}
              onValueChange={handlePickerValueChange}
              title={pickerTitle ?? title ?? 'Select'}
              onBack={handlePickerBack}
              onSave={handlePickerSave}
              searchPlaceholder={pickerSearchPlaceholder}
            />
          </View>
        </Modal>
      )}
    </CellPressable>
  );
}
