/**
 * Tabs design tokens (from Figma node 27-746)
 */

import { colors } from '../theme';

/** Width of each individual tab button (px), tuned to match reference proportions */
export const TAB_WIDTH = 86;

/** Border-radius of the pill container – Figma: rounded-[296px] (fully rounded) */
export const PILL_RADIUS = 100;

/** Active tab tint – Figma: --accents/blue #08f → mapped to app primary */
export const DEFAULT_ACTIVE_COLOR = colors.primary; // #007AFF

/** Inactive tab icon tint – Figma: #cbcbcb */
export const DEFAULT_INACTIVE_ICON_COLOR = '#CBCBCB';

/** Inactive tab label tint – Figma: --text/disable #8a8a8e */
export const DEFAULT_INACTIVE_LABEL_COLOR = '#8A8A8E';

/** Selected tab background – Figma: --fills---vibrant/tertiary #ededed */
export const SELECTED_TAB_BACKGROUND = '#EDEDED';

/** Label font size – Figma: 10px */
export const LABEL_SIZE = 10;

/** Default icon size passed to the icon render function */
export const ICON_SIZE = 24;

/** Inner inset around the tab row inside the main glass capsule */
export const PILL_INSET = 4;

/** Blur intensity for liquid glass – higher so content silhouettes show through (0-100) */
export const BLUR_INTENSITY = 56;

/** Total height of the pill including the capsule inset */
export const PILL_HEIGHT = PILL_INSET + 8 + 28 + 4 + 12 + 8 + PILL_INSET; // 68

/** Vertical padding above the pill in the tab bar container – Figma: pt-[16px] */
export const TAB_BAR_TOP_PADDING = 16;

/** Minimum bottom padding below the pill (when safe area is small) */
export const TAB_BAR_BOTTOM_MIN = 12;

/**
 * Bottom inset for scroll content so the last item can scroll above the floating pill.
 * Use in ScrollView contentContainerStyle.paddingBottom when the screen is a tab root.
 */
export function getFloatingTabBarScrollPadding(insets: { bottom: number }): number {
  const bottomPadding = Math.max(insets.bottom, TAB_BAR_BOTTOM_MIN);
  return TAB_BAR_TOP_PADDING + PILL_HEIGHT + bottomPadding + 8; // +8 so content isn't flush to pill
}
