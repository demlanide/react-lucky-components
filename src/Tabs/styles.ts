/**
 * Tabs styles
 */

import { StyleSheet, Platform } from 'react-native';
import { colors, typography } from '../theme';
import {
  TAB_WIDTH,
  PILL_RADIUS,
  LABEL_SIZE,
  SELECTED_TAB_BACKGROUND,
  PILL_INSET,
} from './constants';

export const styles = StyleSheet.create({
  /* Absolute-positioned wrapper – floats over content so blur has something to frost */
  outerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingTop: 16, // Figma: pt-[16px]
    paddingHorizontal: 25, // Figma: px-[25px]
  },

  /* Shadow layer – separate from pill so overflow:hidden doesn't clip the shadow */
  pillShadow: {
    borderRadius: PILL_RADIUS,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 24,
      },
      android: {
        elevation: 12,
      },
    }),
  },

  /* The pill itself – clips blur + glass layers inside */
  pill: {
    flexDirection: 'row',
    borderRadius: PILL_RADIUS,
    overflow: 'hidden',
    padding: PILL_INSET,
  },

  /*
   * Liquid glass: very light tint so silhouettes of content show through.
   * iOS: minimal so BlurView frost dominates; Android: semi-transparent so blur shows.
   */
  glassOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor:
      Platform.OS === 'ios'
        ? 'rgba(255, 255, 255, 0.06)'
        : 'rgba(255, 255, 255, 0.35)',
  },

  /* Thin white border that simulates light catching the glass edge */
  glassEdge: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: PILL_RADIUS,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.45)',
  },

  /* Bright hairline along the top rim – specular reflection */
  specularHighlight: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },

  /* Selection indicator – light inset pill (Figma: fills/vibrant tertiary) */
  indicator: {
    position: 'absolute',
    top: PILL_INSET,
    left: PILL_INSET,
    bottom: PILL_INSET,
    width: TAB_WIDTH,
    backgroundColor: SELECTED_TAB_BACKGROUND,
    borderRadius: PILL_RADIUS,
  },

  /* Individual tab button – Figma: w-[72px], pt-[6] pb-[7] px-[8], gap-px */
  tabButton: {
    width: TAB_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 6,
    paddingBottom: 7,
    paddingHorizontal: 8,
    gap: 1,
  },

  /* Icon wrapper – sized to Figma's 28 px line-height icon area */
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 28,
    width: 28,
  },

  /* Label – Figma: 10 px / 12 px line-height / -0.1 tracking */
  label: {
    fontSize: LABEL_SIZE,
    lineHeight: 12,
    textAlign: 'center',
    letterSpacing: -0.1,
  },

  /* Notification badge */
  badge: {
    position: 'absolute',
    top: -2,
    right: -8,
    backgroundColor: colors.error,
    borderRadius: 7,
    minWidth: 14,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: colors.white,
    fontSize: 9,
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
  },
});
