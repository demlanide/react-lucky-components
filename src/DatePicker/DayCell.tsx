import { useCallback } from 'react';
import { View } from 'react-native';
import { CALENDAR } from './constants';
import {
  DayRangeFill,
  DayCellInner,
  DayCellOuter,
  DayText,
} from './styles';

export interface DayCellProps {
  day: number;
  date: Date;
  isSelected: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  isToday: boolean;
  isDisabled: boolean;
  onPress: (date: Date) => void;
}

export function DayCell({
  day,
  date,
  isSelected,
  isRangeStart,
  isRangeEnd,
  isInRange,
  isToday,
  isDisabled,
  onPress,
}: DayCellProps) {
  const handlePress = useCallback(() => {
    if (!isDisabled) onPress(date);
  }, [date, isDisabled, onPress]);

  const hasRangeFill = isInRange && !(isRangeStart && isRangeEnd);

  return (
    <DayCellOuter>
      {hasRangeFill ? (
        <DayRangeFill $isRangeStart={isRangeStart} $isRangeEnd={isRangeEnd} />
      ) : null}

      <DayCellInner
        onPress={handlePress}
        disabled={isDisabled}
        $isSelected={isSelected}
        $isToday={isToday}
        $isDisabled={isDisabled}
        accessibilityRole="button"
        accessibilityLabel={`${day}`}
        accessibilityState={{ disabled: isDisabled, selected: isSelected }}
      >
        <DayText $isSelected={isSelected} $isDisabled={isDisabled}>
          {day}
        </DayText>
      </DayCellInner>
    </DayCellOuter>
  );
}

export function EmptyDayCell() {
  return (
    <DayCellOuter>
      <View style={{ width: CALENDAR.cellSize, height: CALENDAR.cellSize }} />
    </DayCellOuter>
  );
}
