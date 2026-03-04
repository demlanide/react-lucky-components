import type { ButtonVariant } from './types';

export const DEFAULT_BUTTON_VARIANT: ButtonVariant = 'primary';

export const BUTTON_VARIANT_COLORS: Record<
  ButtonVariant,
  {
    backgroundColor: string;
    disabledBackgroundColor: string;
    textColor: string;
  }
> = {
  primary: {
    backgroundColor: '#2C2C2C',
    disabledBackgroundColor: '#8A8A8E',
    textColor: '#FFFFFF',
  },
  secondary: {
    backgroundColor: '#FFFFFF',
    disabledBackgroundColor: '#8A8A8E',
    textColor: '#2C2C2C',
  },
};

export const BUTTON_TOKENS = {
  borderRadius: 44,
  paddingVertical: 12,
  paddingHorizontal: 16,
  minHeight: 44,
  gap: 8,
  activeOpacity: 0.7,
  typography: {
    fontFamily: 'SF Pro Display Regular',
    fontSize: 17,
    fontWeight: '600' as const,
    lineHeight: 22,
    letterSpacing: -0.43,
  },
} as const;
