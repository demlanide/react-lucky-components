import { BackChevron } from './icons';
import {
  HeaderRow,
  HeaderBackPressable,
  HeaderTitle,
  EmptyView,
} from './styles';

interface PickerHeaderProps {
  title: string;
  onBack: () => void;
}

export function PickerHeader({ title, onBack }: PickerHeaderProps) {
  return (
    <HeaderRow>
      <HeaderBackPressable
        onPress={onBack}
        accessibilityLabel="Go back"
        accessibilityRole="button"
      >
        <BackChevron />
      </HeaderBackPressable>
      <HeaderTitle>{title}</HeaderTitle>
      <EmptyView />
    </HeaderRow>
  );
}
