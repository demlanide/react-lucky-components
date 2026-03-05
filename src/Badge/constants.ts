import type { BadgeVariant } from './types';

export const DEFAULT_BADGE_VARIANT: BadgeVariant = 'primary';

export const BADGE_VARIANT_COLORS: Record<
  BadgeVariant,
  {
    backgroundColor: string;
    textColor: string;
  }
> = {
  primary: {
    backgroundColor: '#1692FF',
    textColor: '#FFFFFF',
  },
  invers: {
    backgroundColor: '#FFFFFF',
    textColor: '#2C2C2C',
  },
  positive: {
    backgroundColor: '#B2F549',
    textColor: '#2C2C2C',
  },
  negative: {
    backgroundColor: '#FF3B30',
    textColor: '#FFFFFF',
  },
};

export const BADGE_TOKENS = {
  borderRadius: 44,
  paddingVertical: 4,
  paddingHorizontal: 12,
  gap: 8,
  iconSize: 24,
  typography: {
    fontFamily: 'SF Pro',
    fontSize: 13,
    fontWeight: '500' as const,
    lineHeight: 16,
  },
} as const;
