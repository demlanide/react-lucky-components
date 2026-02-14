import { StyleSheet } from 'react-native';
import {
  TRACK_HEIGHT,
  TRACK_WIDTH,
  TRACK_PADDING,
  KNOB_HEIGHT,
  KNOB_WIDTH,
  INDICATOR_HEIGHT,
  INDICATOR_LEFT,
  TEXT_PRIMARY,
  TEXT_SECONDARY,
  IMG_SIZE,
} from './constants';

export const styles = StyleSheet.create({
  /* ── Toggle ──────────────────────────────────────────────────────── */
  track: {
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    overflow: 'hidden',
  },
  knob: {
    position: 'absolute',
    top: TRACK_PADDING,
    left: TRACK_PADDING,
    width: KNOB_WIDTH,
    height: KNOB_HEIGHT,
    borderRadius: KNOB_HEIGHT / 2,
  },
  indicator: {
    position: 'absolute',
    left: INDICATOR_LEFT,
    top: (TRACK_HEIGHT - INDICATOR_HEIGHT) / 2,
    width: 1,
    height: INDICATOR_HEIGHT,
    borderRadius: 0.5,
  },
  trackDisabled: {
    opacity: 0.5,
  },

  /* ── List-cell layout ────────────────────────────────────────────── */
  cell: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 8,
  },
  cellDisabled: {
    opacity: 0.5,
  },
  leading: {
    flex: 1,
    height: IMG_SIZE,
    flexDirection: 'row',
    alignItems: 'center',
  },
  leadingWithImage: {
    gap: 8,
  },
  imageWrapper: {
    width: IMG_SIZE,
    height: IMG_SIZE,
    borderRadius: 6,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  image: {
    width: IMG_SIZE,
    height: IMG_SIZE,
    borderRadius: 6,
  },
  titleGroup: {
    flexShrink: 1,
    justifyContent: 'center',
    paddingBottom: 2,
  },
  title: {
    fontSize: 17,
    fontWeight: '400',
    lineHeight: 22,
    letterSpacing: -0.43,
    color: TEXT_PRIMARY,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
    letterSpacing: -0.08,
    color: TEXT_SECONDARY,
  },

  /* ── Navigation trailing (detail text + chevron) ─────────────────── */
  trailingNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detail: {
    fontSize: 17,
    fontWeight: '400',
    lineHeight: 22,
    letterSpacing: -0.43,
    color: TEXT_SECONDARY,
  },
});
