import type { AccessibilityState } from 'react-native';

interface TogglePressParams {
  disabled: boolean;
  value: boolean;
  onValueChange?: (value: boolean) => void;
}

interface ListCellPressParams extends TogglePressParams {
  isSwitchTrailing: boolean;
  onPress?: () => void;
}

interface ListCellAccessibilityParams {
  isSwitchTrailing: boolean;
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
  value,
  onValueChange,
  onPress,
}: ListCellPressParams): () => void {
  return () => {
    if (disabled) return;
    if (isSwitch) {
      onValueChange?.(!value);
      return;
    }
    onPress?.();
  };
}

export function getListCellAccessibilityState({
  isSwitchTrailing: isSwitch,
  value,
  disabled,
}: ListCellAccessibilityParams): AccessibilityState {
  if (isSwitch) {
    return { checked: value, disabled };
  }
  return { disabled };
}

