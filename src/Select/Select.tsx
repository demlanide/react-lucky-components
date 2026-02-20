import { useCallback, useMemo, useState } from 'react';
import { Keyboard, Modal, Platform, StatusBar } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Input } from '../Input/Input';
import { Picker } from '../Picker/Picker';
import type { SelectProps } from './types';
import { ModalContainer, Pressable, ValueText } from './styles';

const CHEVRON_COLOR = '#8E8E93';

function ChevronDown() {
  return (
    <Svg width="14" height="8" viewBox="0 0 14 8" fill="none">
      <Path fill-rule="evenodd" clip-rule="evenodd" d="M7.37629 7.37629C7.18876 7.56376 6.93445 7.66907 6.66929 7.66907C6.40412 7.66907 6.14982 7.56376 5.96229 7.37629L0.305288 1.71929C0.209778 1.62704 0.133596 1.5167 0.0811869 1.39469C0.0287779 1.27269 0.00119157 1.14147 3.77564e-05 1.00869C-0.00111606 0.87591 0.0241859 0.744231 0.0744668 0.621335C0.124748 0.498438 0.199001 0.386786 0.292893 0.292893C0.386786 0.199 0.498438 0.124747 0.621334 0.0744663C0.744231 0.0241854 0.87591 -0.00111606 1.00869 3.77571e-05C1.14147 0.00119157 1.27269 0.0287779 1.39469 0.0811869C1.5167 0.133596 1.62704 0.209778 1.71929 0.305288L6.66929 5.25529L11.6193 0.305288C11.8079 0.12313 12.0605 0.0223355 12.3227 0.0246139C12.5849 0.0268924 12.8357 0.132061 13.0211 0.317469C13.2065 0.502877 13.3117 0.75369 13.314 1.01589C13.3162 1.27808 13.2154 1.53069 13.0333 1.71929L7.37629 7.37629Z" fill="#738295"/>
    </Svg>
  );
}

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
          rightIcon={<ChevronDown />}
          containerStyle={containerStyle}
          inputWrapperStyle={inputWrapperStyle}
          pointerEvents="none"
        />
      </Pressable>

      <Modal
        visible={visible}
        animationType="slide"
        presentationStyle={'pageSheet'}
        onRequestClose={close}
        dragIndicatorStyle={{ backgroundColor: 'black' }}
      >
        <ModalContainer style={{ paddingTop: Platform.OS === 'ios' ? 0 : (StatusBar.currentHeight ?? 0) }}>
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
          />
        </ModalContainer>
      </Modal>
    </>
  );
}
