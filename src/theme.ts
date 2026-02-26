/**
 * Default theme tokens used by components.
 * Consumers can override colors via component props (e.g. activeTintColor, inactiveTrackColor).
 */

export const colors = {
  primary: '#007AFF',
  white: '#FFFFFF',
  error: '#FF3B30',
  gray300: '#D1D1D6',
  gray400: '#738295',
} as const;

export const typography = {
  fontWeight: {
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
} as const;
