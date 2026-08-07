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

export const ModalContainer = styled.View<{ $bottomInset: number }>`
  background-color: ${CALENDAR.colors.background};
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  /* Clear the home indicator: safe-area inset plus the standard bottom gap. */
  padding-bottom: ${({ $bottomInset }) => $bottomInset + 16}px;
`;

export const Grabber = styled.View`
  width: 64px;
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

export const DayCellOuter = styled.View`
  position: relative;
  flex: 1;
  height: ${CALENDAR.cellSize}px;
  align-items: center;
  justify-content: center;
  background-color: transparent;
`;

export const DayRangeFill = styled.View.attrs({
  pointerEvents: 'none' as const,
})<{
  $isRangeStart: boolean;
  $isRangeEnd: boolean;
}>`
  position: absolute;
  top: 0;
  bottom: 0;
  left: ${({ $isRangeStart }) => ($isRangeStart ? '50%' : 0)};
  right: ${({ $isRangeEnd }) => ($isRangeEnd ? '50%' : 0)};
  background-color: ${CALENDAR.colors.rangeBackground};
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

/* ── Footer buttons (Clear + Save) ───────────────────────────────── */

export const ButtonRow = styled.View`
  flex-direction: row;
  gap: 12px;
  padding-horizontal: ${CALENDAR.padding}px;
`;

export const SaveButton = styled(RNPressable)`
  flex: 1;
  height: 44px;
  border-radius: 44px;
  background-color: ${CALENDAR.colors.saveButton};
  align-items: center;
  justify-content: center;
`;

export const SaveButtonText = styled.Text`
  font-size: 17px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${CALENDAR.colors.saveButtonText};
`;

export const ClearButton = styled(RNPressable)`
  flex: 1;
  height: 44px;
  border-radius: 44px;
  background-color: ${CALENDAR.colors.rangeBackground};
  align-items: center;
  justify-content: center;
`;

export const ClearButtonText = styled.Text`
  font-size: 17px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${CALENDAR.colors.primary};
`;

/* ── Calendar content wrapper ─────────────────────────────────────── */

export const CalendarBody = styled.View`
  padding-top: 8px;
  padding-bottom: 16px;
  /* Fixed at the 6-week maximum a month can span: the sheet keeps ONE height
     across months, so the month-nav chevrons stay put under a rapidly tapping
     finger instead of jumping when a 5-row month flips to a 6-row one. */
  height: ${CALENDAR.cellSize * 6 + 8 + 16}px;
`;
