import { Modal, View } from 'react-native';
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
}: PickerModalProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onBack}
    >
      <View style={{ flex: 1, backgroundColor: '#FFF', paddingTop: insets.top }}>
        <Picker
          items={items}
          selectedValue={selectedValue}
          onValueChange={onValueChange}
          title={title}
          onBack={onBack}
          onSave={onSave}
          searchPlaceholder={searchPlaceholder}
        />
      </View>
    </Modal>
  );
}
