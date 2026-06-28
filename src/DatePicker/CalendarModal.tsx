import { useCallback, useMemo, useState } from 'react';
import { Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DAY_LABELS, MONTH_NAMES } from './constants';
import { DayCell, EmptyDayCell } from './DayCell';
import { ChevronLeft, ChevronRight } from './icons';
import {
  ButtonRow,
  CalendarBody,
  CalendarHeaderRow,
  ClearButton,
  ClearButtonText,
  DayLabelCell,
  DayLabelText,
  DayLabelsRow,
  Grabber,
  ModalContainer,
  ModalOverlay,
  MonthTitle,
  NavButton,
  SaveButton,
  SaveButtonText,
  WeekRow,
} from './styles';
import type { DatePickerMode, DateRangeValue } from './types';
import {
  buildWeeks,
  isBefore,
  isBetween,
  isSameDay,
  parseLocalDate,
  toISOLocal,
  type CalendarDay,
} from './utils';

/* ── Props ───────────────────────────────────────────────────────── */

export interface CalendarModalProps {
  visible: boolean;
  mode: DatePickerMode;
  initialSingle?: string;
  initialRange: DateRangeValue;
  initialYear: number;
  initialMonth: number;
  minDate: Date | null;
  maxDate: Date | null;
  saveLabel?: string;
  clearLabel?: string;
  onSave: (single: string | undefined, range: DateRangeValue) => void;
  onClose: () => void;
}

/* ── Component ───────────────────────────────────────────────────── */

export function CalendarModal({
  visible,
  mode,
  initialSingle,
  initialRange,
  initialYear,
  initialMonth,
  minDate,
  maxDate,
  saveLabel = 'Save',
  clearLabel = 'Clear',
  onSave,
  onClose,
}: CalendarModalProps) {
  const today = useMemo(() => new Date(), []);
  const insets = useSafeAreaInsets();

  const [viewYear, setViewYear] = useState(initialYear);
  const [viewMonth, setViewMonth] = useState(initialMonth);
  const [pendingSingle, setPendingSingle] = useState(initialSingle);
  const [pendingRange, setPendingRange] = useState<DateRangeValue>(initialRange);

  /* Reset internal state whenever the modal opens with new props */
  const prevVisibleRef = useMemo(() => ({ current: false }), []);
  if (visible && !prevVisibleRef.current) {
    // Sync to latest props on each open
    if (viewYear !== initialYear) setViewYear(initialYear);
    if (viewMonth !== initialMonth) setViewMonth(initialMonth);
    setPendingSingle(initialSingle);
    setPendingRange(initialRange);
  }
  prevVisibleRef.current = visible;

  const weeks = useMemo(
    () => buildWeeks(viewYear, viewMonth),
    [viewYear, viewMonth],
  );

  const selectedSingleDate = useMemo(
    () => (pendingSingle ? parseLocalDate(pendingSingle) : null),
    [pendingSingle],
  );

  const rangeStartDate = useMemo(
    () => (pendingRange.startDate ? parseLocalDate(pendingRange.startDate) : null),
    [pendingRange.startDate],
  );

  const rangeEndDate = useMemo(
    () => (pendingRange.endDate ? parseLocalDate(pendingRange.endDate) : null),
    [pendingRange.endDate],
  );

  /* ── Navigation ─────────────────────────────────────────────────── */

  const goToPrevMonth = useCallback(() => {
    setViewMonth((m) => {
      if (m === 0) {
        setViewYear((y) => y - 1);
        return 11;
      }
      return m - 1;
    });
  }, []);

  const goToNextMonth = useCallback(() => {
    setViewMonth((m) => {
      if (m === 11) {
        setViewYear((y) => y + 1);
        return 0;
      }
      return m + 1;
    });
  }, []);

  /* ── Day press ──────────────────────────────────────────────────── */

  const handleDayPress = useCallback(
    (date: Date) => {
      if (mode === 'single') {
        setPendingSingle(toISOLocal(date));
        return;
      }

      setPendingRange((prev) => {
        const hasCompleteRange = prev.startDate && prev.endDate;

        if (hasCompleteRange || !prev.startDate) {
          return { startDate: toISOLocal(date), endDate: undefined };
        }

        const start = parseLocalDate(prev.startDate)!;
        if (isBefore(date, start)) {
          return { startDate: toISOLocal(date), endDate: undefined };
        }

        return { startDate: prev.startDate, endDate: toISOLocal(date) };
      });
    },
    [mode],
  );

  /* ── Save ───────────────────────────────────────────────────────── */

  const handleSave = useCallback(() => {
    onSave(pendingSingle, {
      startDate: pendingRange.startDate,
      endDate: pendingRange.endDate,
    });
  }, [pendingSingle, pendingRange, onSave]);

  /* ── Clear ──────────────────────────────────────────────────────── */

  const handleClear = useCallback(() => {
    setPendingSingle(undefined);
    setPendingRange({});
  }, []);

  /* ── Day disabled check ─────────────────────────────────────────── */

  const isDayDisabled = useCallback(
    (date: Date) => {
      if (minDate && isBefore(date, minDate)) return true;
      if (maxDate && date > maxDate && !isSameDay(date, maxDate)) return true;
      return false;
    },
    [minDate, maxDate],
  );

  /* ── Calendar grid ──────────────────────────────────────────────── */

  const calendarContent = useMemo(() => {
    return weeks.map((week, wi) => (
      <WeekRow key={wi}>
        {week.map((cell: CalendarDay | null, ci: number) => {
          if (!cell) return <EmptyDayCell key={`e${ci}`} />;

          const { day, date } = cell;
          const dayDisabled = isDayDisabled(date);
          const isToday = isSameDay(date, today);

          let isSelected = false;
          let isRangeStart = false;
          let isRangeEnd = false;
          let isInRange = false;

          if (mode === 'single') {
            isSelected =
              selectedSingleDate != null && isSameDay(date, selectedSingleDate);
          } else {
            if (rangeStartDate && isSameDay(date, rangeStartDate)) {
              isSelected = true;
              isRangeStart = true;
            }
            if (rangeEndDate && isSameDay(date, rangeEndDate)) {
              isSelected = true;
              isRangeEnd = true;
            }
            if (rangeStartDate && rangeEndDate) {
              isInRange = isBetween(date, rangeStartDate, rangeEndDate);
            }
          }

          return (
            <DayCell
              key={day}
              day={day}
              date={date}
              isSelected={isSelected}
              isRangeStart={isRangeStart}
              isRangeEnd={isRangeEnd}
              isInRange={isInRange}
              isToday={isToday}
              isDisabled={dayDisabled}
              onPress={handleDayPress}
            />
          );
        })}
      </WeekRow>
    ));
  }, [
    weeks,
    mode,
    selectedSingleDate,
    rangeStartDate,
    rangeEndDate,
    today,
    isDayDisabled,
    handleDayPress,
  ]);

  const canSave =
    mode === 'single'
      ? pendingSingle != null
      : // Range mode: an empty range is valid (e.g. a group that runs indefinitely)
        // and a complete range is valid, but a half-picked range (a start with no end)
        // is not — so allow save only when start/end are both unset or both set.
        (pendingRange.startDate != null) === (pendingRange.endDate != null);

  const hasSelection =
    mode === 'single'
      ? pendingSingle != null
      : pendingRange.startDate != null || pendingRange.endDate != null;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <ModalOverlay onPress={onClose}>
        <ModalContainer
          $bottomInset={insets.bottom}
          onStartShouldSetResponder={() => true}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          <Grabber />

          <CalendarHeaderRow>
            <NavButton
              onPress={goToPrevMonth}
              accessibilityLabel="Previous month"
              accessibilityRole="button"
            >
              <ChevronLeft />
            </NavButton>
            <MonthTitle>
              {MONTH_NAMES[viewMonth]} {viewYear}
            </MonthTitle>
            <NavButton
              onPress={goToNextMonth}
              accessibilityLabel="Next month"
              accessibilityRole="button"
            >
              <ChevronRight />
            </NavButton>
          </CalendarHeaderRow>

          <DayLabelsRow>
            {DAY_LABELS.map((label) => (
              <DayLabelCell key={label}>
                <DayLabelText>{label}</DayLabelText>
              </DayLabelCell>
            ))}
          </DayLabelsRow>

          <CalendarBody>{calendarContent}</CalendarBody>

          <ButtonRow>
            {hasSelection && (
              <ClearButton
                onPress={handleClear}
                accessibilityLabel={clearLabel}
                accessibilityRole="button"
                testID="datepicker-clear-button"
              >
                <ClearButtonText>{clearLabel}</ClearButtonText>
              </ClearButton>
            )}
            <SaveButton
              onPress={handleSave}
              disabled={!canSave}
              accessibilityLabel={saveLabel}
              accessibilityRole="button"
              testID="datepicker-save-button"
              style={{ opacity: canSave ? 1 : 0.4 }}
            >
              <SaveButtonText>{saveLabel}</SaveButtonText>
            </SaveButton>
          </ButtonRow>
        </ModalContainer>
      </ModalOverlay>
    </Modal>
  );
}
