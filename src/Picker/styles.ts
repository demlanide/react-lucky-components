import { Platform, Pressable } from 'react-native';
import styled from 'styled-components/native';
import {
  TEXT_PRIMARY,
  TEXT_SECONDARY,
  SEARCH_BG,
  SEARCH_PLACEHOLDER_COLOR,
  SEARCH_BORDER_RADIUS,
  SEARCH_PADDING,
  CELL_GAP,
  CELL_HEIGHT,
  RADIO_SIZE,
  RADIO_DOT_SIZE,
  RADIO_BORDER_WIDTH,
  RADIO_BORDER_COLOR,
  RADIO_ACTIVE_COLOR,
  HEADER_HEIGHT,
  SAVE_BUTTON_BG,
  SAVE_BUTTON_TEXT_COLOR,
  SAVE_BUTTON_HEIGHT,
  SAVE_BUTTON_BORDER_RADIUS,
  CELL_PADDING_HORIZONTAL,
  CELL_PADDING_VERTICAL,
} from './constants';

/* ── Outer wrapper ────────────────────────────────────────────────── */

export const Container = styled.View`
  flex: 1;
  background: transparent;
`;

export const TopOverlay = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  gap: 10px;
  align-items: center;
`;

/* ── Header ───────────────────────────────────────────────────────── */

export const Grabber = styled.View`
  width: 36px;
  height: 5px;
  flex-shrink: 0;
  border-radius: 100px;
  background-color: #CCCCCC;
  margin-vertical: 5px;
`;

export const HeaderRow = styled.View`
  flex-direction: row;
  align-items: center;
  height: ${HEADER_HEIGHT}px;
  padding-horizontal: ${CELL_PADDING_HORIZONTAL}px;
  padding-vertical: 8px;
  width: 100%;
`;

export const HeaderBackPressable = styled(Pressable)`
  width: ${HEADER_HEIGHT}px;
  height: ${HEADER_HEIGHT}px;
  align-items: center;
  justify-content: center;
  margin-left: -8px;
`;

export const HeaderTitle = styled.Text`
  flex: 1;
  color: ${TEXT_PRIMARY};
  text-align: center;

  font-family: "SB Sans Text";
  font-size: 16px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: -0.32px;
`;

export const EmptyView = styled.View`
  width: ${HEADER_HEIGHT}px;
  height: ${HEADER_HEIGHT}px;
`;

/* ── Save button ──────────────────────────────────────────────────── */

export const SaveButton = styled(Pressable)`
  height: ${SAVE_BUTTON_HEIGHT}px;
  border-radius: ${SAVE_BUTTON_BORDER_RADIUS}px;
  background-color: ${SAVE_BUTTON_BG};
  align-items: center;
  justify-content: center;
  margin-horizontal: ${CELL_PADDING_HORIZONTAL}px;
  margin-bottom: ${CELL_PADDING_HORIZONTAL}px;
`;

export const SaveButtonText = styled.Text`
  font-size: 17px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${SAVE_BUTTON_TEXT_COLOR};
`;

/* ── Search field ─────────────────────────────────────────────────── */

export const SearchContainer = styled.View`
  background: transparent;
  width: 90%;
`;

export const SearchGlassShell = styled.View(() => ({
  position: 'relative',
  overflow: 'hidden',
  borderRadius: SEARCH_BORDER_RADIUS,
  ...Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
    },
    android: {
      elevation: 3,
    },
    default: {},
  }),
}));

export const SearchBlurLayer = styled.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`;

export const SearchGlassOverlay = styled.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: ${Platform.OS === 'ios'
    ? 'rgba(255, 255, 255, 0.06)'
    : 'rgba(255, 255, 255, 0.35)'};
`;

export const SearchGlassEdge = styled.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: ${SEARCH_BORDER_RADIUS}px;
  border-width: 1px;
  border-color: rgba(255, 255, 255, 0.5);
`;

export const SearchGlassHighlight = styled.View`
  position: absolute;
  top: 0;
  left: 16px;
  right: 16px;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.72);
`;

export const SearchFieldRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
  background-color: ${SEARCH_BG};
  border-radius: ${SEARCH_BORDER_RADIUS}px;
  padding: ${SEARCH_PADDING}px;
`;

export const SearchInput = styled.TextInput.attrs({
  placeholderTextColor: SEARCH_PLACEHOLDER_COLOR,
})`
  flex: 1;
  font-size: 17px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.08px;
  color: ${TEXT_PRIMARY};
  padding: 0;
`;

/* ── List cell row ────────────────────────────────────────────────── */

export const CellPressable = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  padding: ${CELL_PADDING_HORIZONTAL}px;
  gap: ${CELL_GAP}px;
`;

export const Leading = styled.View`
  flex: 1;
  height: ${CELL_HEIGHT}px;
  flex-direction: row;
  align-items: center;
`;

export const TitleGroup = styled.View`
  flex-shrink: 1;
  justify-content: center;
  padding-bottom: 2px;
`;

export const TitleText = styled.Text`
  font-size: 17px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${TEXT_PRIMARY};
`;

export const SubtitleText = styled.Text`
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  letter-spacing: -0.08px;
  color: ${TEXT_SECONDARY};
`;

/* ── Radio button ─────────────────────────────────────────────────── */

export const RadioOuter = styled.View<{ $selected: boolean }>`
  width: ${RADIO_SIZE}px;
  height: ${RADIO_SIZE}px;
  border-radius: ${RADIO_SIZE / 2}px;
  border-width: ${RADIO_BORDER_WIDTH}px;
  border-color: ${({ $selected }) =>
    $selected ? RADIO_ACTIVE_COLOR : RADIO_BORDER_COLOR};
  background-color: transparent;
  align-items: center;
  justify-content: center;
`;

export const RadioCircle = styled.View<{ $selected: boolean }>`
  width: ${({ $selected }) => ($selected ? RADIO_DOT_SIZE : 0)}px;
  height: ${({ $selected }) => ($selected ? RADIO_DOT_SIZE : 0)}px;
  border-radius: ${RADIO_DOT_SIZE / 2}px;
  background-color: ${RADIO_ACTIVE_COLOR};
`;

/* ── Empty state ──────────────────────────────────────────────────── */

export const EmptyContainer = styled.View`
  padding: ${CELL_PADDING_HORIZONTAL*2}px;
  align-items: center;
`;

export const EmptyText = styled.Text`
  font-size: 17px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${TEXT_SECONDARY};
`;
