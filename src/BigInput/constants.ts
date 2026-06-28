export const BIG_INPUT_TOKENS = {
  titleColor: '#6F7F95',
  titleFontFamily: 'SF Pro Display Regular',
  titleFontSize: 26,
  titleFontWeight: '400' as const,
  titleLineHeight: 32,
  titleLetterSpacing: 0.2,

  valueColor: '#1C1C1E',
  valueFontFamily: 'SB Sans Text',
  valueFontSize: 80,
  valueFontWeight: '700' as const,
  valueLineHeight: 88,
  valueLetterSpacing: -2,

  detailColor: '#1C1C1E',
  detailFontFamily: 'SB Sans Text',
  detailFontSize: 80,
  detailFontWeight: '700' as const,
  detailLineHeight: 88,
  detailLetterSpacing: -2,
  detailGap: 4,
  detailIconSize: 24,
  detailIconColor: '#2C2C2E',

  underlineColor: 'rgba(255, 255, 255, 0.55)',
  underlineHeight: 2,

  minInputWidth: 72,
  maxInputWidth: 280,
  widthPerCharacter: 42,

  /** Base font size of the value text; shrinks to fit when the value is long. */
  inputFontSize: 34,
  /** Smallest font size the value is allowed to shrink to before clipping. */
  inputMinFontSize: 16,
  inputLineHeight: 40,

  inputPlaceholderColor: '#8E8E93',
  topPadding: 8,
  bottomPadding: 8,
} as const;
