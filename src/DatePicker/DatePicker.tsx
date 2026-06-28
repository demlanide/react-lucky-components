import { useCallback, useMemo, useState } from 'react';
import { Keyboard } from 'react-native';
import { Input } from '../Input/Input';
import { CalendarModal } from './CalendarModal';
import { CalendarIcon } from './icons';
import { Pressable } from './styles';
import type { DatePickerProps, DateRangeValue } from './types';
import { formatDisplayValue, parseLocalDate, sanitizeValue } from './utils';

export function DatePicker({
  mode = 'single',
  value,
  onChange,
  minDate: minDateStr,
  maxDate: maxDateStr,
  placeholder,
  required = false,
  helperText,
  errorText,
  disabled = false,
  saveLabel,
  clearLabel,
  containerStyle,
  inputWrapperStyle,
  testID,
  renderTrigger,
}: DatePickerProps) {
  const [visible, setVisible] = useState(false);
  const today = useMemo(() => new Date(), []);

  const minDate = useMemo(
    () => (minDateStr ? parseLocalDate(minDateStr) : null),
    [minDateStr],
  );
  const maxDate = useMemo(
    () => (maxDateStr ? parseLocalDate(maxDateStr) : null),
    [maxDateStr],
  );

  const safeValue = useMemo(
    () => sanitizeValue(value, mode, minDate, maxDate),
    [value, mode, minDate, maxDate],
  );

  const displayValue = useMemo(
    () => formatDisplayValue(safeValue, mode),
    [safeValue, mode],
  );

  /* ── Derive what to pass into the modal ─────────────────────────── */

  const initialSingle =
    mode === 'single' && typeof safeValue === 'string' ? safeValue : undefined;

  const initialRange: DateRangeValue =
    mode === 'range' && safeValue && typeof safeValue === 'object'
      ? (safeValue as DateRangeValue)
      : {};

  const resolveInitialDate = useCallback((): { year: number; month: number } => {
    if (mode === 'single' && typeof safeValue === 'string' && safeValue) {
      const d = parseLocalDate(safeValue);
      if (d) return { year: d.getFullYear(), month: d.getMonth() };
    }
    if (mode === 'range' && safeValue && typeof safeValue === 'object') {
      const rv = safeValue as DateRangeValue;
      if (rv.startDate) {
        const d = parseLocalDate(rv.startDate);
        if (d) return { year: d.getFullYear(), month: d.getMonth() };
      }
    }
    return { year: today.getFullYear(), month: today.getMonth() };
  }, [safeValue, mode, today]);

  /* ── Handlers ───────────────────────────────────────────────────── */

  const open = useCallback(() => {
    if (disabled) return;
    Keyboard.dismiss();
    setVisible(true);
  }, [disabled]);

  const close = useCallback(() => setVisible(false), []);

  const handleSave = useCallback(
    (single: string | undefined, range: DateRangeValue) => {
      if (mode === 'single') {
        if (single) onChange?.(single);
      } else {
        onChange?.({ startDate: range.startDate, endDate: range.endDate });
      }
      setVisible(false);
    },
    [mode, onChange],
  );

  const { year: initYear, month: initMonth } = resolveInitialDate();

  return (
    <>
      {renderTrigger ? renderTrigger(displayValue, open) : (
        <Pressable
          onPress={open}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityState={{ disabled }}
          testID={testID}
        >
          <Input
            value={displayValue}
            placeholder={placeholder}
            required={required}
            helperText={helperText}
            errorText={errorText}
            editable={false}
            disabled={disabled}
            rightIcon={<CalendarIcon />}
            containerStyle={containerStyle}
            inputWrapperStyle={inputWrapperStyle}
            pointerEvents="none"
          />
        </Pressable>
      )}

      <CalendarModal
        visible={visible}
        mode={mode}
        initialSingle={initialSingle}
        initialRange={initialRange}
        initialYear={initYear}
        initialMonth={initMonth}
        minDate={minDate}
        maxDate={maxDate}
        saveLabel={saveLabel}
        clearLabel={clearLabel}
        onSave={handleSave}
        onClose={close}
      />
    </>
  );
}
