import Svg, { Path } from 'react-native-svg';
import { CALENDAR } from './constants';

export function CalendarIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Path
        d="M6.5 1.5V4.5M13.5 1.5V4.5M2.5 7.5H17.5M4.5 3H15.5C16.6046 3 17.5 3.89543 17.5 5V16C17.5 17.1046 16.6046 18 15.5 18H4.5C3.39543 18 2.5 17.1046 2.5 16V5C2.5 3.89543 3.39543 3 4.5 3Z"
        stroke="#738295"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M6 11H6.01M10 11H10.01M14 11H14.01M6 14.5H6.01M10 14.5H10.01"
        stroke="#738295"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ChevronLeft() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 18L9 12L15 6"
        stroke={CALENDAR.colors.chevron}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ChevronRight() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 18L15 12L9 6"
        stroke={CALENDAR.colors.chevron}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
