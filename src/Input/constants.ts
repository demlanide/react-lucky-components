/**
 * Input design tokens — align with Figma DS (node 120-4768).
 */
export const INPUT_TOKENS = {
  // Border
  borderWidth: 1,
  borderRadius: 12,
  borderColor: {
    default: '#EFF4F7',
    focused: '#007AFF',
    error: '#FF3B30',
    disabled: '#D1D1D6',
  },

  // Background — filled field look (Figma 120-4768)
  backgroundColor: {
    default: '#EFF4F7',
    disabled: '#F2F2F7',
  },

  // Floating placeholder (small text always on top)
  floatingPlaceholder: {
    fontFamily: 'SB Sans Text',
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
    letterSpacing: -0.32,
    letterBigSpacing: 0.2,
    color: '#8E8E93',
  },
  requiredAsteriskColor: '#FF3B30',

  // Typography — input (SB Sans Text, filled field)
  input: {
    fontFamily: 'SB Sans Text',
    supportingFontFamily: 'SF Pro Display Regular',
    fontSize: 16,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: 0,
    color: '#1C1C1E',
    placeholderColor: '#8E8E93',
  },

  // Typography — supporting (helper / error)
  supporting: {
    fontFamily: 'SB Sans Text',
    fontSize: 16,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: -0.32,
    color: {
      helper: '#636366',
      error: '#FF5C16',
    },
  },

  // Layout
  containerGap: 0,
  wrapperHeight: 56,
  wrapperPaddingTop: 8,
  inputPaddingTop: 26,
  paddingHorizontal: 16,
  paddingVertical: 6,
  disabledOpacity: 0.7,
} as const;
