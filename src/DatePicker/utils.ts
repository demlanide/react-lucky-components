import type { DatePickerValue, DateRangeValue } from './types';

/* ── Local-date parsing (no timezone shifts) ─────────────────────── */

export function parseLocalDate(iso: string): Date | null {
  const parts = iso.split('-');
  if (parts.length !== 3) return null;
  const y = Number(parts[0]);
  const m = Number(parts[1]) - 1;
  const d = Number(parts[2]);
  if (Number.isNaN(y) || Number.isNaN(m) || Number.isNaN(d)) return null;
  return new Date(y, m, d);
}

export function toISOLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/* ── Comparison helpers ──────────────────────────────────────────── */

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isBefore(a: Date, b: Date): boolean {
  return toISOLocal(a) < toISOLocal(b);
}

export function isAfter(a: Date, b: Date): boolean {
  return toISOLocal(a) > toISOLocal(b);
}

export function isBetween(d: Date, start: Date, end: Date): boolean {
  const iso = toISOLocal(d);
  return iso >= toISOLocal(start) && iso <= toISOLocal(end);
}

/* ── Calendar grid builder ───────────────────────────────────────── */

export interface CalendarDay {
  day: number;
  date: Date;
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

/** Monday-based: 0 = Mon … 6 = Sun */
function getMondayBasedDay(date: Date): number {
  return (date.getDay() + 6) % 7;
}

export function buildWeeks(year: number, month: number): (CalendarDay | null)[][] {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = new Date(year, month, 1);
  const startOffset = getMondayBasedDay(firstDay);

  const weeks: (CalendarDay | null)[][] = [];
  let currentWeek: (CalendarDay | null)[] = [];

  for (let i = 0; i < startOffset; i++) {
    currentWeek.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    currentWeek.push({ day, date });
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return weeks;
}

/* ── Display formatting ──────────────────────────────────────────── */

export function formatDisplayValue(
  value: DatePickerValue | undefined,
  mode: 'single' | 'range',
): string {
  if (value == null) return '';

  if (mode === 'single') {
    if (typeof value !== 'string' || !value) return '';
    const d = parseLocalDate(value);
    if (!d) return '';
    const day = String(d.getDate()).padStart(2, '0');
    const mon = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}.${mon}.${year}`;
  }

  const range = value as DateRangeValue;
  const startDate = range.startDate ? parseLocalDate(range.startDate) : null;
  const endDate = range.endDate ? parseLocalDate(range.endDate) : null;

  if (!startDate && !endDate) return '';

  const fmt = (d: Date) => {
    const day = String(d.getDate()).padStart(2, '0');
    const mon = String(d.getMonth() + 1).padStart(2, '0');
    return `${day}.${mon}`;
  };

  if (startDate && endDate) return `${fmt(startDate)}-${fmt(endDate)}`;
  if (startDate) return fmt(startDate);
  return '';
}

/* ── Value sanitization against min/max ──────────────────────────── */

export function sanitizeValue(
  value: DatePickerValue | undefined,
  mode: 'single' | 'range',
  minDate?: Date | null,
  maxDate?: Date | null,
): DatePickerValue | undefined {
  if (value == null) return undefined;

  if (mode === 'single') {
    if (typeof value !== 'string' || !value) return undefined;
    const d = parseLocalDate(value);
    if (!d) return undefined;
    if (minDate && isBefore(d, minDate)) return undefined;
    if (maxDate && isAfter(d, maxDate)) return undefined;
    return value;
  }

  const range = value as DateRangeValue;
  let start = range.startDate ? parseLocalDate(range.startDate) : null;
  let end = range.endDate ? parseLocalDate(range.endDate) : null;

  if (start && minDate && isBefore(start, minDate)) start = null;
  if (start && maxDate && isAfter(start, maxDate)) start = null;
  if (end && minDate && isBefore(end, minDate)) end = null;
  if (end && maxDate && isAfter(end, maxDate)) end = null;
  if (!start) end = null;

  if (!start && !end) return undefined;
  return {
    startDate: start ? toISOLocal(start) : undefined,
    endDate: end ? toISOLocal(end) : undefined,
  };
}
