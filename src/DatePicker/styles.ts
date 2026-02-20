import { Pressable as RNPressable } from 'react-native';
import styled from 'styled-components/native';
import { CALENDAR } from './constants';
import { INPUT_TOKENS } from '../Input/constants';

/* ── Trigger ─────────────────────────────────────────────────────── */

export const Pressable = styled(RNPressable)`
  width: 100%;
`;

/* ── Modal ────────────────────────────────────────────────────────── */

export const ModalOverlay = styled(RNPressable)`
  flex: 1;
  justify-content: flex-end;
  background-color: rgba(0, 0, 0, 0.4);
`;

export const ModalContainer = styled.View`
  background-color: ${CALENDAR.colors.background};
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  padding-bottom: 16px;
`;

export const Grabber = styled.View`
  width: 36px;
  height: 5px;
  border-radius: 100px;
  background-color: #cccccc;
  align-self: center;
  margin-top: 8px;
  margin-bottom: 4px;
`;

/* ── Calendar header (month title + nav) ─────────────────────────── */

export const CalendarHeaderRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: ${CALENDAR.headerHeight}px;
  padding-horizontal: ${CALENDAR.padding}px;
`;

export const MonthTitle = styled.Text`
  font-family: ${CALENDAR.typography.monthTitle.fontFamily};
  font-size: ${CALENDAR.typography.monthTitle.fontSize}px;
  font-weight: ${CALENDAR.typography.monthTitle.fontWeight};
  line-height: ${CALENDAR.typography.monthTitle.lineHeight}px;
  color: ${CALENDAR.colors.primary};
  flex: 1;
  text-align: center;
`;

export const NavButton = styled(RNPressable)`
  width: ${CALENDAR.headerHeight}px;
  height: ${CALENDAR.headerHeight}px;
  align-items: center;
  justify-content: center;
`;

/* ── Day-of-week labels ──────────────────────────────────────────── */

export const DayLabelsRow = styled.View`
  flex-direction: row;
  padding-horizontal: ${CALENDAR.padding}px;
  margin-bottom: 4px;
`;

export const DayLabelCell = styled.View`
  width: ${CALENDAR.cellSize}px;
  height: ${CALENDAR.dayLabelHeight}px;
  align-items: center;
  justify-content: center;
  flex: 1;
`;

export const DayLabelText = styled.Text`
  font-family: ${CALENDAR.typography.dayLabel.fontFamily};
  font-size: ${CALENDAR.typography.dayLabel.fontSize}px;
  font-weight: ${CALENDAR.typography.dayLabel.fontWeight};
  line-height: ${CALENDAR.typography.dayLabel.lineHeight}px;
  color: ${CALENDAR.colors.secondary};
`;

/* ── Day grid ────────────────────────────────────────────────────── */

export const WeekRow = styled.View`
  flex-direction: row;
  padding-horizontal: ${CALENDAR.padding}px;
`;

export const DayCellOuter = styled.View<{
  $isInRange: boolean;
  $isRangeStart: boolean;
  $isRangeEnd: boolean;
}>`
  flex: 1;
  height: ${CALENDAR.cellSize}px;
  align-items: center;
  justify-content: center;
  background-color: ${({ $isInRange }) =>
    $isInRange ? CALENDAR.colors.rangeBackground : 'transparent'};
  border-top-left-radius: ${({ $isRangeStart }) => ($isRangeStart ? CALENDAR.cellSize / 2 : 0)}px;
  border-bottom-left-radius: ${({ $isRangeStart }) => ($isRangeStart ? CALENDAR.cellSize / 2 : 0)}px;
  border-top-right-radius: ${({ $isRangeEnd }) => ($isRangeEnd ? CALENDAR.cellSize / 2 : 0)}px;
  border-bottom-right-radius: ${({ $isRangeEnd }) => ($isRangeEnd ? CALENDAR.cellSize / 2 : 0)}px;
`;

export const DayCellInner = styled(RNPressable)<{
  $isSelected: boolean;
  $isToday: boolean;
  $isDisabled: boolean;
}>`
  width: ${CALENDAR.cellSize}px;
  height: ${CALENDAR.cellSize}px;
  border-radius: ${CALENDAR.cellSize / 2}px;
  align-items: center;
  justify-content: center;
  background-color: ${({ $isSelected }) =>
    $isSelected ? CALENDAR.colors.accent : 'transparent'};
  border-width: ${({ $isToday, $isSelected }) =>
    $isToday && !$isSelected ? 1 : 0}px;
  border-color: ${CALENDAR.colors.todayBorder};
  opacity: ${({ $isDisabled }) => ($isDisabled ? 0.3 : 1)};
`;

export const DayText = styled.Text<{
  $isSelected: boolean;
  $isDisabled: boolean;
}>`
  font-family: ${CALENDAR.typography.day.fontFamily};
  font-size: ${CALENDAR.typography.day.fontSize}px;
  font-weight: ${CALENDAR.typography.day.fontWeight};
  line-height: ${CALENDAR.typography.day.lineHeight}px;
  color: ${({ $isSelected }) =>
    $isSelected ? CALENDAR.colors.accentText : CALENDAR.colors.primary};
`;

/* ── Save button ─────────────────────────────────────────────────── */

export const SaveButton = styled(RNPressable)`
  height: 50px;
  border-radius: ${CALENDAR.borderRadius}px;
  background-color: ${CALENDAR.colors.saveButton};
  align-items: center;
  justify-content: center;
  margin-horizontal: ${CALENDAR.padding}px;
  margin-bottom: ${CALENDAR.padding}px;
`;

export const SaveButtonText = styled.Text`
  font-size: 17px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${CALENDAR.colors.saveButtonText};
`;

/* ── Calendar content wrapper ─────────────────────────────────────── */

export const CalendarBody = styled.View`
  padding-top: 8px;
  padding-bottom: 16px;
`;
