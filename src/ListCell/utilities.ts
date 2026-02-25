import type { AccessibilityState } from 'react-native';

interface TogglePressParams {
  disabled: boolean;
  value: boolean;
  onValueChange?: (value: boolean) => void;
}

interface ListCellPressParams extends TogglePressParams {
  isSwitchTrailing: boolean;
  isSelectorTrailing: boolean;
  onPress?: () => void;
  onSelectorPress?: () => void;
}

interface ListCellAccessibilityParams {
  isSwitchTrailing: boolean;
  isSelectionTrailing?: boolean;
  selected?: boolean;
  value: boolean;
  disabled: boolean;
}

export function handleTogglePress({
  disabled,
  value,
  onValueChange,
}: TogglePressParams): void {
  if (disabled) return;
  onValueChange?.(!value);
}

export function createListCellPressHandler({
  disabled,
  isSwitchTrailing: isSwitch,
  isSelectorTrailing: isSelector,
  value,
  onValueChange,
  onPress,
  onSelectorPress,
}: ListCellPressParams): () => void {
  return () => {
    if (disabled) return;
    if (isSwitch) {
      onValueChange?.(!value);
      return;
    }
    if (isSelector) {
      onSelectorPress?.();
      return;
    }
    onPress?.();
  };
}

export function getListCellAccessibilityState({
  isSwitchTrailing: isSwitch,
  isSelectionTrailing,
  selected,
  value,
  disabled,
}: ListCellAccessibilityParams): AccessibilityState {
  if (isSwitch) {
    return { checked: value, disabled };
  }
  if (isSelectionTrailing) {
    return { checked: selected, disabled };
  }
  return { disabled };
}

