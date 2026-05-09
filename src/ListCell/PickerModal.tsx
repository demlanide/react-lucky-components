import { useEffect, useState, type ReactNode } from 'react';
import {
  Keyboard,
  Modal,
  Platform,
  View,
  type KeyboardEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Picker } from '../Picker';
import type { PickerItem } from '../Picker/types';

export interface PickerModalProps {
  visible: boolean;
  items: PickerItem[];
  selectedValue?: string;
  onValueChange: (value: string) => void;
  title: string;
  onBack: () => void;
  onSave: (value: string) => void;
  searchPlaceholder: string;
  background?: ReactNode;
  topFade?: ReactNode;
}

export function PickerModal({
  visible,
  items,
  selectedValue,
  onValueChange,
  title,
  onBack,
  onSave,
  searchPlaceholder,
  background,
  topFade,
}: PickerModalProps) {
  const insets = useSafeAreaInsets();
  const [keyboardInset, setKeyboardInset] = useState(0);

  useEffect(() => {
    const handleShow = (event: KeyboardEvent) => {
      setKeyboardInset(Math.max(0, Math.round(event.endCoordinates.height)));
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
  }, []);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onBack}
    >
      <View style={{ flex: 1, backgroundColor: '#FFF', paddingTop: insets.top }}>
        {background}
        <Picker
          items={items}
          selectedValue={selectedValue}
          onValueChange={onValueChange}
          title={title}
          onBack={onBack}
          onSave={onSave}
          searchPlaceholder={searchPlaceholder}
          keyboardInset={keyboardInset}
          topFade={topFade}
          background={background}
        />
      </View>
    </Modal>
  );
}
