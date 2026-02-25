import { useCallback, useMemo, useState } from 'react';
import { Keyboard, Modal } from 'react-native';

import { Input } from '../Input/Input';
import { Icon } from '../Icon';
import { Picker } from '../Picker/Picker';
import type { SelectProps } from './types';
import { ModalContainer, Overlay, Pressable, SheetBackdrop } from './styles';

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
}: SelectProps) {
  const [visible, setVisible] = useState(false);
  const [pendingValue, setPendingValue] = useState(selectedValue);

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
  }, []);

  const handlePickerChange = useCallback((value: string) => {
    setPendingValue(value);
  }, []);

  const handleSave = useCallback(
    (value: string) => {
      onValueChange?.(value);
      setVisible(false);
    },
    [onValueChange],
  );

  const handleBack = useCallback(() => {
    setVisible(false);
  }, []);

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
            />
          </ModalContainer>
        </SheetBackdrop>
      </Modal>
    </>
  );
}
