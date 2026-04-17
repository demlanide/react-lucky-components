/**
 * ListCell dimensions and design tokens (from Figma node 1:2991 / 27:776).
 * List-cell typography uses Figma design variables.
 */

import type { ListCellTrailingPreset } from './types';

/* ── Toggle dimensions ─────────────────────────────────────────────── */
export const TRACK_WIDTH = 64;
export const TRACK_HEIGHT = 28;
export const TRACK_PADDING = 2;
export const KNOB_WIDTH = 39;
export const KNOB_HEIGHT = 24;
export const TRAVEL = TRACK_WIDTH - TRACK_PADDING * 2 - KNOB_WIDTH; // 21 px

/* "I" indicator — centred in the non-knob area when the switch is ON */
export const INDICATOR_HEIGHT = 10;
export const INDICATOR_LEFT = TRACK_PADDING + (TRAVEL - 1) / 2;

/* Hollow circle — centred in the non-knob area when the switch is OFF */
export const CIRCLE_SIZE = 10;
export const CIRCLE_OFF_LEFT =
  TRACK_PADDING + KNOB_WIDTH + (TRAVEL - CIRCLE_SIZE) / 2;

/* ── List-cell typography (Figma design variables) ────────────────── */
export const TEXT_PRIMARY = '#2C2C2C'; // Text/Primary
export const TEXT_SECONDARY = '#738295'; // Text/Secondary

/* ── List-cell image ───────────────────────────────────────────────── */
export const IMG_SIZE = 44;

/* ── Chevron (navigation trailing) ─────────────────────────────────── */
export const CHEVRON_CONTAINER_SIZE = 24;
export const CHEVRON_STROKE_WIDTH = 2;
export const CHEVRON_COLOR = '#C7C7CC';

/* ── Radio / Checkbox (selection trailing) ─────────────────────────── */
export const SELECTION_ICON_SIZE = 24;
export const RADIO_INNER_SIZE = 21; // 87.5% of 24
export const CHECKBOX_INNER_SIZE = 20; // ~83.3% of 24
export const BRAND_GREEN = '#B2F549';

export const DEFAULT_LIST_CELL_TRAILING: ListCellTrailingPreset = 'none';
export const DEFAULT_STANDALONE_LIST_CELL_TRAILING: ListCellTrailingPreset = 'switch';
export const DEFAULT_ACTIVE_TRACK_COLOR = '#B2F549';
export const DEFAULT_INACTIVE_TRACK_COLOR = '#738295';
export const DEFAULT_THUMB_COLOR = '#FFFFFF';
