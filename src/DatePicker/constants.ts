export const CALENDAR = {
  cellSize: 40,
  cellGap: 2,
  headerHeight: 44,
  dayLabelHeight: 32,
  padding: 16,
  borderRadius: 12,

  colors: {
    primary: '#2C2C2C',
    secondary: '#738295',
    disabled: '#C7C7CC',
    accent: '#2C2C2C',
    accentText: '#FFFFFF',
    rangeBackground: 'rgba(44, 44, 44, 0.08)',
    todayBorder: '#2C2C2C',
    background: '#FFFFFF',
    modalBackground: '#EFF4F7',
    chevron: '#2C2C2C',
    saveButton: '#2C2C2C',
    saveButtonText: '#FFFFFF',
  },

  typography: {
    monthTitle: {
      fontFamily: 'SB Sans Text',
      fontSize: 16,
      fontWeight: '600' as const,
      lineHeight: 20,
    },
    dayLabel: {
      fontFamily: 'SB Sans Text',
      fontSize: 13,
      fontWeight: '500' as const,
      lineHeight: 18,
    },
    day: {
      fontFamily: 'SB Sans Text',
      fontSize: 16,
      fontWeight: '500' as const,
      lineHeight: 20,
    },
  },
} as const;

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

export const SHORT_MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

export const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
