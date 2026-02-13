/**
 * Hook for tab root screens that use a ScrollView.
 * Returns the recommended paddingBottom so content (e.g. Logout button) can scroll
 * above the floating tab bar instead of being cut off.
 */

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getFloatingTabBarScrollPadding } from './constants';

export function useFloatingTabBarScrollPadding(): number {
  const insets = useSafeAreaInsets();
  return getFloatingTabBarScrollPadding(insets);
}
