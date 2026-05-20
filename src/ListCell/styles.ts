import { Animated, TouchableOpacity } from 'react-native';
import styled from 'styled-components/native';
import {
  TRACK_HEIGHT,
  TRACK_WIDTH,
  TRACK_PADDING,
  KNOB_HEIGHT,
  KNOB_WIDTH,
  INDICATOR_HEIGHT,
  INDICATOR_LEFT,
  CIRCLE_SIZE,
  CIRCLE_OFF_LEFT,
  TEXT_PRIMARY,
  TEXT_SECONDARY,
  IMG_SIZE,
} from './constants';

/* ── Toggle ────────────────────────────────────────────────────────── */

export const Track = styled(Animated.View)<{ $disabled?: boolean }>`
  width: ${TRACK_WIDTH}px;
  height: ${TRACK_HEIGHT}px;
  border-radius: ${TRACK_HEIGHT / 2}px;
  overflow: hidden;
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
`;

export const Knob = styled(Animated.View)`
  position: absolute;
  top: ${TRACK_PADDING}px;
  left: ${TRACK_PADDING}px;
  width: ${KNOB_WIDTH}px;
  height: ${KNOB_HEIGHT}px;
  border-radius: ${KNOB_HEIGHT / 2}px;
`;

export const Indicator = styled(Animated.View)`
  position: absolute;
  left: ${INDICATOR_LEFT}px;
  top: ${(TRACK_HEIGHT - INDICATOR_HEIGHT) / 2}px;
  width: 1px;
  height: ${INDICATOR_HEIGHT}px;
  border-radius: 0.5px;
`;

export const CircleOff = styled(Animated.View)`
  position: absolute;
  left: ${CIRCLE_OFF_LEFT}px;
  top: ${(TRACK_HEIGHT - CIRCLE_SIZE) / 2}px;
  width: ${CIRCLE_SIZE}px;
  height: ${CIRCLE_SIZE}px;
  border-radius: ${CIRCLE_SIZE / 2}px;
  border-width: 1.5px;
  background-color: transparent;
`;

/* ── List-cell layout ──────────────────────────────────────────────── */

export const CellPressable = styled(TouchableOpacity)<{ $dimmed?: boolean }>`
  flex-direction: row;
  align-items: center;
  padding: 16px;
  gap: 8px;
  opacity: ${({ $dimmed }) => ($dimmed ? 0.5 : 1)};
`;

export const Leading = styled.View<{ $withLeading?: boolean }>`
  flex: 1;
  height: ${IMG_SIZE}px;
  flex-direction: row;
  align-items: center;
  gap: ${({ $withLeading }) => ($withLeading ? 8 : 0)}px;
`;

export const ImageWrapper = styled.View`
  width: ${IMG_SIZE}px;
  height: ${IMG_SIZE}px;
  border-radius: 8px;
  overflow: hidden;
  border-width: 0.5px;
  border-color: rgba(0, 0, 0, 0.06);
  background-color: #F2F2F2;
  padding: 4px;
`;

export const LeadingImage = styled.Image`
  width: 100%;
  height: 100%;
  border-radius: 4px;
  resize-mode: contain;
`;

export const TitleGroup = styled.View<{ $hasTextSubtitle?: boolean }>`
  flex-shrink: 1;
  justify-content: center;
  padding-bottom: 0px;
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
  line-height: 120%;
  letter-spacing: -0.08px;
  color: ${TEXT_SECONDARY};
  margin-top: 2px;
`;

/* ── Navigation trailing (detail text + chevron) ─────────────────── */

export const TrailingNavigation = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const DetailText = styled.Text`
  font-size: 17px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.43px;
  color: ${TEXT_PRIMARY};
`;

/* ── Text-only trailing (detail text, no chevron) ────────────────── */

export const TrailingText = styled.View`
  flex-direction: row;
  align-items: center;
`;

/* ── Selection trailing (radio / checkbox) ────────────────────────── */

export const TrailingSelection = styled.View`
  flex-direction: row;
  align-items: center;
`;

/* ── Mini variant ─────────────────────────────────────────────────── */

export const MiniCellPressable = styled(TouchableOpacity)`
  flex-direction: row;
  align-items: center;
  background-color: white;
  border-radius: 44px;
  padding: 8px 12px;
  gap: 8px;
  align-self: flex-start;
`;

export const MiniTitleText = styled.Text`
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  letter-spacing: -0.08px;
  color: ${TEXT_PRIMARY};
  flex: 1;
`;
