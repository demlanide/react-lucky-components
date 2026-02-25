import { CALENDAR } from './constants';
import { Icon } from '../Icon';

export function CalendarIcon() {
  return <Icon name="calendar" />;
}

export function ChevronLeft() {
  return (
    <Icon name="chevron-left" color={CALENDAR.colors.chevron} />
  );
}

export function ChevronRight() {
  return (
    <Icon name="chevron-right" color={CALENDAR.colors.chevron} />
  );
}
