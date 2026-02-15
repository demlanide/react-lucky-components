import type { AccessibilityState } from 'react-native';
import type { ListCellTrailing } from './types';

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

export const DEFAULT_LIST_CELL_TRAILING: ListCellTrailing = 'switch';
export const DEFAULT_ACTIVE_TRACK_COLOR = '#B2F549';
export const DEFAULT_PRESSABLE_HIT_SLOP = 8;

export function isStandaloneToggle(title?: string): boolean {
  return !title;
}

export function isSwitchTrailing(trailing: ListCellTrailing): boolean {
  return trailing === 'switch';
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

