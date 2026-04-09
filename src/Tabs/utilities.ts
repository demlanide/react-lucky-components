import {
  DEFAULT_ACTIVE_COLOR,
  DEFAULT_INACTIVE_ICON_COLOR,
  DEFAULT_INACTIVE_LABEL_COLOR,
  TAB_BAR_BOTTOM_MIN,
} from './constants';
import type { TabItem } from './types';

export function getBottomPadding(insetBottom: number): number {
  return Math.max(insetBottom, TAB_BAR_BOTTOM_MIN);
}

export function getTabIconColor(
  isFocused: boolean,
  activeColor?: string,
  inactiveColor?: string
): string {
  if (isFocused) return activeColor ?? DEFAULT_ACTIVE_COLOR;
  return inactiveColor ?? DEFAULT_INACTIVE_ICON_COLOR;
}

export function getTabLabelColor(
  isFocused: boolean,
  activeColor?: string,
  inactiveColor?: string
): string {
  if (isFocused) return activeColor ?? DEFAULT_ACTIVE_COLOR;
  return inactiveColor ?? DEFAULT_INACTIVE_LABEL_COLOR;
}

export function getTabAccessibilityLabel(tab: TabItem): string {
  return tab.accessibilityLabel ?? `${tab.label} tab`;
}

export function hasBadge(badge?: number | null): badge is number {
  return badge != null && badge > 0;
}

export function formatBadgeValue(badge: number): string {
  return badge > 99 ? '99+' : String(badge);
}
