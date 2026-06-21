import { forwardRef, startTransition, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { Keyboard, Modal, Platform, TextInput } from 'react-native';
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
  Title,
  Underline,
  ValueInput,
  ValueRow,
} from './styles';
import type { BigInputProps } from './types';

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
  const [draftValue, setDraftValue] = useState(() => value ?? defaultValue ?? '');
  const lastControlledValueRef = useRef(value);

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
    setDraftValue(value ?? '');
  }, [isValueControlled, value]);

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

  const handleChangeText = useCallback(
    (text: string) => {
      setDraftValue(text);
      if (!onChangeText) return;

      if (isValueControlled) {
        startTransition(() => {
          onChangeText(text);
        });
        return;
      }

      onChangeText(text);
    },
    [isValueControlled, onChangeText],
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
      <Container style={containerStyle}>
        {title.length > 0 && <Title>{title}</Title>}
        <ValueRow>
          <AnyValueInput
            ref={textInputRef}
            {...textInputProps}
            value={isValueControlled ? draftValue : undefined}
            defaultValue={isValueControlled ? undefined : defaultValue}
            editable={editable}
            onChangeText={handleChangeText}
            keyboardType={isNumeral ? (textInputProps.keyboardType ?? 'decimal-pad') : textInputProps.keyboardType}
            placeholder={textInputProps.placeholder ?? ''}
            placeholderTextColor={placeholderTextColor}
            $isNumeral={isNumeral}
            style={[inputStyle]}
          />

          {detailLabel.length > 0 && (
            <DetailTrigger
              onPress={openDetailPicker}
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
