import { useCallback } from 'react';
import type { PickerItem } from './types';
import {
  CellPressable,
  Leading,
  TitleGroup,
  TitleText,
  SubtitleText,
  RadioOuter,
  RadioCircle,
} from './styles';

interface PickerRowProps {
  item: PickerItem;
  selected: boolean;
  onPress: (value: string) => void;
}

export function PickerRow({ item, selected, onPress }: PickerRowProps) {
  const handlePress = useCallback(() => {
    onPress(item.value);
  }, [item.value, onPress]);

  return (
    <CellPressable
      onPress={handlePress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
    >
      <Leading>
        <TitleGroup>
          <TitleText numberOfLines={1}>{item.label}</TitleText>
          {item.subtitle != null && (
            <SubtitleText numberOfLines={1}>{item.subtitle}</SubtitleText>
          )}
        </TitleGroup>
      </Leading>
      <RadioOuter $selected={selected}>
        <RadioCircle $selected={selected} />
      </RadioOuter>
    </CellPressable>
  );
}
