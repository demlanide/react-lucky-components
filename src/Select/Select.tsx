import { useCallback, useEffect, useMemo, useState } from 'react';
import { Keyboard, Modal, Platform, type KeyboardEvent } from 'react-native';

import { Input } from '../Input/Input';
import { Icon } from '../Icon';
import { Picker } from '../Picker/Picker';
import type { SelectProps } from './types';
import {
  KeyboardInsetFill,
  ModalContainer,
  Overlay,
  Pressable,
  SheetBackdrop,
} from './styles';

export function Select({
  items,
  selectedValue,
  onValueChange,
  placeholder,
  required = false,
  helperText,
  errorText,
  disabled = false,
  sheetTitle,
  searchable = true,
  searchPlaceholder,
  showSave = true,
  containerStyle,
  inputWrapperStyle,
  testID,
  closeModalOnValueChange = false,
}: SelectProps) {
  const [visible, setVisible] = useState(false);
  const [pendingValue, setPendingValue] = useState(selectedValue);
  const [keyboardInset, setKeyboardInset] = useState(0);

  const selectedLabel = useMemo(() => {
    if (selectedValue == null) return '';
    const item = items.find((i) => i.value === selectedValue);
    return item?.label ?? '';
  }, [items, selectedValue]);

  const open = useCallback(() => {
    if (disabled) return;
    Keyboard.dismiss();
    setPendingValue(selectedValue);
    setVisible(true);
  }, [disabled, selectedValue]);

  const close = useCallback(() => {
    setVisible(false);
    setKeyboardInset(0);
  }, []);

  const handlePickerChange = useCallback((value: string) => {
    setPendingValue(value);
    onValueChange?.(value);
    if (closeModalOnValueChange) {
      setVisible(false);
    }
  }, []);

  const handleSave = useCallback(
    () => setVisible(false),
    [],
  );

  const handleBack = useCallback(() => {
    setVisible(false);
    setKeyboardInset(0);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const handleShow = (event: KeyboardEvent) => {
      setKeyboardInset(Math.round(event.endCoordinates.height));
    };

    const handleHide = () => {
      setKeyboardInset(0);
    };

    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(showEvent, handleShow);
    const hideSubscription = Keyboard.addListener(hideEvent, handleHide);

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, [visible]);

  return (
    <>
      <Pressable
        onPress={open}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        testID={testID}
      >
        <Input
          placeholder={placeholder}
          required={required}
          value={selectedLabel}
          helperText={helperText}
          errorText={errorText}
          editable={false}
          rightIcon={<Icon name="chevron-down" />}
          containerStyle={containerStyle}
          inputWrapperStyle={inputWrapperStyle}
          pointerEvents="none"
        />
      </Pressable>

      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={close}
      >
        <SheetBackdrop>
          <Overlay onPress={close} />
          <ModalContainer>
            <Picker
              items={items}
              selectedValue={pendingValue}
              onValueChange={handlePickerChange}
              title={sheetTitle ?? placeholder}
              onBack={handleBack}
              onSave={showSave ? handleSave : undefined}
              searchable={searchable}
              searchPlaceholder={searchPlaceholder}
              grabber={true}
              fitContent={true}
              keyboardInset={keyboardInset}
            />
          </ModalContainer>
          <KeyboardInsetFill style={{ height: keyboardInset }} />
        </SheetBackdrop>
      </Modal>
    </>
  );
}
