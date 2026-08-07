import { forwardRef, startTransition, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { Keyboard, Modal, Platform, TextInput, type LayoutChangeEvent } from 'react-native';
import { Icon } from '../Icon';
import { Picker } from '../Picker/Picker';
import { BIG_INPUT_TOKENS } from './constants';
import {
  Container,
  DetailPickerContainer,
  DetailPickerOverlay,
  DetailPickerSheetBackdrop,
  DetailText,
  DetailTrigger,
  MeasureText,
  Title,
  Underline,
  ValueInput,
  ValueRow,
} from './styles';
import type { BigInputProps } from './types';

/**
 * The device's decimal separator ('.' or ','). RU/EU locales render the
 * `decimal-pad` with a comma, so "0,5" must be understood as 0.5.
 */
const DECIMAL_SEP: '.' | ',' = (() => {
  try {
    const sep = new Intl.NumberFormat().formatToParts(1.1).find((p) => p.type === 'decimal')?.value;
    return sep === ',' ? ',' : '.';
  } catch {
    return '.';
  }
})();
/**
 * Thousands grouping is a THIN SPACE for every locale: a subtle gap reads as
 * grouping without competing with the decimal separator ("2 107" vs "2,107"),
 * and it can never be confused with a comma decimal.
 */
const GROUP_SEP = '\u2009';

/**
 * Normalize a displayed/typed value to a clean, parseFloat-friendly string:
 * a dot decimal separator and no grouping. The locale decimal separator (comma
 * on RU/EU keyboards) becomes a dot; everything else non-numeric is dropped.
 */
const sanitizeNumeral = (raw: string): string => {
  const normalized = DECIMAL_SEP === ',' ? raw.replace(/,/g, '.') : raw.replace(/,/g, '');
  const cleaned = normalized.replace(/[^0-9.]/g, '');
  const firstDot = cleaned.indexOf('.');
  if (firstDot === -1) return cleaned;
  return cleaned.slice(0, firstDot + 1) + cleaned.slice(firstDot + 1).replace(/\./g, '');
};

/** Format a clean numeric string for display: group the integer part in thousands. */
const formatNumeralDisplay = (raw: string): string => {
  const cleaned = sanitizeNumeral(raw);
  if (!cleaned) return '';
  const hasDot = cleaned.includes('.');
  const [intPart = '', decPart = ''] = cleaned.split('.');
  const groupedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, GROUP_SEP);
  return hasDot ? `${groupedInt}${DECIMAL_SEP}${decPart}` : groupedInt;
};

export const BigInput = forwardRef<TextInput, BigInputProps>(function BigInput({
  title = 'Enter amount',
  isNumeral = false,
  value,
  defaultValue,
  editable = true,
  detail,
  detailChangeList = [],
  onDetailChange,
  detailPickerTitle = 'Select detail',
  onChangeText,
  placeholderTextColor = BIG_INPUT_TOKENS.inputPlaceholderColor,
  containerStyle,
  inputStyle,
  underlineStyle,
  ...textInputProps
}: BigInputProps, ref) {
  const textInputRef = useRef<TextInput>(null);
  useImperativeHandle(ref, () => textInputRef.current!, []);
  // styled-components v6 RN types omit 'ref'; cast to pass it safely
  const AnyValueInput = ValueInput as React.ComponentType<any>;

  const [detailPickerVisible, setDetailPickerVisible] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [uncontrolledDetail, setUncontrolledDetail] = useState(detail ?? '');
  const [draftValue, setDraftValue] = useState(() => {
    const initial = value ?? defaultValue ?? '';
    return isNumeral ? formatNumeralDisplay(initial) : initial;
  });
  const lastControlledValueRef = useRef(value);
  // Grouping count of the currently displayed value — used to detect the
  // keystrokes where a separator appears/disappears (999→1 000), the only
  // moments the native field needs an offset reset while focused.
  const lastGroupSepCountRef = useRef(
    ((value ?? defaultValue ?? '').match(new RegExp(GROUP_SEP, 'g')) ?? []).length,
  );

  // Auto-shrink: measure how wide the value would render at the base font size
  // and scale it down so long numbers (with thousands separators) never clip.
  const [containerWidth, setContainerWidth] = useState(0);
  const [detailWidth, setDetailWidth] = useState(0);
  const [measuredTextWidth, setMeasuredTextWidth] = useState(0);

  const handleContainerLayout = useCallback((e: LayoutChangeEvent) => {
    setContainerWidth(e.nativeEvent.layout.width);
  }, []);
  const handleDetailLayout = useCallback((e: LayoutChangeEvent) => {
    setDetailWidth(e.nativeEvent.layout.width);
  }, []);
  const handleMeasureLayout = useCallback((e: LayoutChangeEvent) => {
    setMeasuredTextWidth(e.nativeEvent.layout.width);
  }, []);

  const isValueControlled = value !== undefined;
  const isDetailControlled = detail !== undefined;
  const currentDetail = isDetailControlled ? (detail ?? '') : uncontrolledDetail;
  const hasDetailOptions = detailChangeList.length > 0;

  useEffect(() => {
    if (isDetailControlled || currentDetail.length > 0 || detailChangeList.length === 0) return;
    setUncontrolledDetail(detailChangeList[0]?.value ?? '');
  }, [currentDetail.length, detailChangeList, isDetailControlled]);

  useEffect(() => {
    if (!isValueControlled) return;
    if (lastControlledValueRef.current === value) return;
    lastControlledValueRef.current = value;
    const next = isNumeral ? formatNumeralDisplay(value ?? '') : value ?? '';
    lastGroupSepCountRef.current = (next.match(new RegExp(GROUP_SEP, 'g')) ?? []).length;
    setDraftValue(next);
  }, [isNumeral, isValueControlled, value]);

  useEffect(() => {
    if (!detailPickerVisible) {
      setKeyboardHeight(0);
      return;
    }
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const showSub = Keyboard.addListener(showEvent, (e) => setKeyboardHeight(e.endCoordinates.height));
    const hideSub = Keyboard.addListener(hideEvent, () => setKeyboardHeight(0));
    return () => { showSub.remove(); hideSub.remove(); };
  }, [detailPickerVisible]);

  const matchedDetailOption = useMemo(() => {
    if (!hasDetailOptions || currentDetail.length === 0) return undefined;
    return detailChangeList.find(
      (item) => item.value === currentDetail || item.label === currentDetail,
    );
  }, [currentDetail, detailChangeList, hasDetailOptions]);

  const detailLabel = matchedDetailOption?.triggerLabel ?? matchedDetailOption?.value ?? currentDetail;
  const selectedDetailValue = matchedDetailOption?.value ?? detailChangeList[0]?.value;

  // Width left for the value text after the currency detail, with a little slack
  // so it never touches the screen edge.
  const availableValueWidth =
    isNumeral && containerWidth > 0
      ? Math.max(containerWidth - detailWidth - 8, 0)
      : 0;
  const valueFontScale =
    isNumeral && availableValueWidth > 0 && measuredTextWidth > availableValueWidth
      ? Math.max(
          availableValueWidth / measuredTextWidth,
          BIG_INPUT_TOKENS.inputMinFontSize / BIG_INPUT_TOKENS.inputFontSize,
        )
      : 1;
  const valueFontStyle = isNumeral
    ? {
        fontSize: BIG_INPUT_TOKENS.inputFontSize * valueFontScale,
        lineHeight: BIG_INPUT_TOKENS.inputLineHeight,
        maxWidth: availableValueWidth > 0 ? availableValueWidth : undefined,
      }
    : undefined;

  const handleChangeText = useCallback(
    (text: string) => {
      // For numeral inputs, show thousands separators but emit a clean
      // (separator-free) value so consumers can parseFloat() it directly.
      const emitted = isNumeral ? sanitizeNumeral(text) : text;
      const formatted = isNumeral ? formatNumeralDisplay(emitted) : text;
      setDraftValue(formatted);

      // iOS: inserting/removing a grouping separator makes the text longer or
      // shorter than what the user typed; UITextField's intrinsic width catches
      // up a frame later and its stale scroll offset clips the leading digit
      // ("3 010" shows as " 010"). On exactly those keystrokes, re-set the
      // native text next frame — offset resets, caret lands at the end (where
      // amount entry lives anyway).
      if (isNumeral && Platform.OS === 'ios') {
        const sepCount = (formatted.match(new RegExp(GROUP_SEP, 'g')) ?? []).length;
        if (sepCount !== lastGroupSepCountRef.current) {
          lastGroupSepCountRef.current = sepCount;
          requestAnimationFrame(() => {
            const node = textInputRef.current;
            node?.setNativeProps({ text: '' });
            node?.setNativeProps({ text: formatted });
          });
        }
      }

      if (!onChangeText) return;

      if (isValueControlled) {
        startTransition(() => {
          onChangeText(emitted);
        });
        return;
      }

      onChangeText(emitted);
    },
    [isNumeral, isValueControlled, onChangeText],
  );

  // iOS keeps UITextField's internal scroll offset from the last focused edit
  // when the controlled value is reformatted mid-typing (inserting a grouping
  // separator shifts the text). Blurred, that stale offset clips the LAST
  // digit ("2 107" renders as "2 10"); focused again, the digit "reappears".
  // Re-setting the native text on blur forces a fresh layout at offset zero.
  const handleValueBlur = useCallback(
    (e: unknown) => {
      if (isNumeral && Platform.OS === 'ios') {
        const node = textInputRef.current;
        node?.setNativeProps({ text: '' });
        node?.setNativeProps({ text: draftValue });
      }
      (textInputProps.onBlur as ((ev: unknown) => void) | undefined)?.(e);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [draftValue, isNumeral, textInputProps.onBlur],
  );

  const openDetailPicker = useCallback(() => {
    if (!hasDetailOptions || !editable) return;
    Keyboard.dismiss();
    setDetailPickerVisible(true);
  }, [editable, hasDetailOptions]);

  const closeDetailPicker = useCallback(() => {
    setDetailPickerVisible(false);
  }, []);

  const handleDetailValueChange = useCallback(
    (nextValue: string) => {
      if (!isDetailControlled) setUncontrolledDetail(nextValue);
      onDetailChange?.(nextValue);
      setDetailPickerVisible(false);
    },
    [isDetailControlled, onDetailChange],
  );

  return (
    <>
      <Container style={containerStyle} onLayout={handleContainerLayout}>
        {title.length > 0 && <Title>{title}</Title>}
        {isNumeral && (
          <MeasureText onLayout={handleMeasureLayout} numberOfLines={1}>
            {draftValue.length > 0 ? draftValue : (textInputProps.placeholder ?? '')}
          </MeasureText>
        )}
        <ValueRow>
          <AnyValueInput
            ref={textInputRef}
            {...textInputProps}
            value={isValueControlled ? draftValue : undefined}
            defaultValue={isValueControlled ? undefined : defaultValue}
            editable={editable}
            onChangeText={handleChangeText}
            onBlur={handleValueBlur}
            keyboardType={isNumeral ? (textInputProps.keyboardType ?? 'decimal-pad') : textInputProps.keyboardType}
            placeholder={textInputProps.placeholder ?? ''}
            placeholderTextColor={placeholderTextColor}
            numberOfLines={1}
            $isNumeral={isNumeral}
            style={[valueFontStyle, inputStyle]}
          />

          {detailLabel.length > 0 && (
            <DetailTrigger
              onPress={openDetailPicker}
              onLayout={handleDetailLayout}
              disabled={!hasDetailOptions || !editable}
              accessibilityRole={hasDetailOptions ? 'button' : undefined}
              accessibilityState={{ disabled: !hasDetailOptions || !editable }}
              $disabled={!hasDetailOptions || !editable}
            >
              <DetailText>{detailLabel}</DetailText>
              {hasDetailOptions && (
                <Icon
                  name="chevron-solid-down"
                  size={BIG_INPUT_TOKENS.detailIconSize}
                  color={BIG_INPUT_TOKENS.detailIconColor}
                />
              )}
            </DetailTrigger>
          )}
        </ValueRow>
        <Underline style={underlineStyle} />
      </Container>

      {hasDetailOptions && (
        <Modal
          visible={detailPickerVisible}
          animationType="slide"
          transparent
          onRequestClose={closeDetailPicker}
        >
          <DetailPickerSheetBackdrop>
            <DetailPickerOverlay onPress={closeDetailPicker} />
            <DetailPickerContainer $keyboardInset={keyboardHeight}>
              <Picker
                items={detailChangeList}
                selectedValue={selectedDetailValue}
                onValueChange={handleDetailValueChange}
                title={detailPickerTitle}
                onBack={closeDetailPicker}
                searchable={detailChangeList.length > 8}
                grabber
                fitContent
                keyboardInset={keyboardHeight}
                headerBackgroundColor="#eff4f7"
              />
            </DetailPickerContainer>
          </DetailPickerSheetBackdrop>
        </Modal>
      )}
    </>
  );
});
