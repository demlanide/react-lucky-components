import { Platform } from 'react-native';
import Animated from 'react-native-reanimated';
import styled from 'styled-components/native';
import { colors, typography } from '../theme';
import {
  LABEL_SIZE,
  PILL_INSET,
  PILL_RADIUS,
  SELECTED_TAB_BACKGROUND,
  TAB_BAR_TOP_PADDING,
  TAB_WIDTH,
} from './constants';

export const OuterContainer = styled.View<{ $bottomPadding: number }>`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  align-items: center;
  padding-top: ${TAB_BAR_TOP_PADDING}px;
  padding-horizontal: 16px;
  padding-bottom: ${({ $bottomPadding }) => `${$bottomPadding}px`};
`;

export const PillShadow = styled.View(() => ({
  borderRadius: PILL_RADIUS,
  ...Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 24,
    },
    android: {
      elevation: 12,
    },
    default: {},
  }),
}));

export const Pill = styled.View`
  flex-direction: row;
  border-radius: ${PILL_RADIUS}px;
  overflow: hidden;
  padding: ${PILL_INSET}px;
`;

export const BlurLayer = styled.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`;

export const GlassOverlay = styled.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: ${Platform.OS === 'ios'
    ? 'rgba(255, 255, 255, 0.06)'
    : 'rgba(255, 255, 255, 0.35)'};
`;

export const GlassEdge = styled.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: ${PILL_RADIUS}px;
  border-width: 1.5px;
  border-color: rgba(255, 255, 255, 0.45);
`;

export const SpecularHighlight = styled.View`
  position: absolute;
  top: 0;
  left: 20px;
  right: 20px;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.7);
`;

export const Indicator = styled(Animated.View)`
  position: absolute;
  top: ${PILL_INSET}px;
  left: ${PILL_INSET}px;
  bottom: ${PILL_INSET}px;
  width: ${TAB_WIDTH}px;
  background-color: ${SELECTED_TAB_BACKGROUND};
  border-radius: ${PILL_RADIUS}px;
`;

export const TabButton = styled.Pressable`
  width: ${TAB_WIDTH}px;
  align-items: center;
  justify-content: center;
  padding-top: 8px;
  padding-bottom: 8px;
  padding-horizontal: 8px;
  gap: 4px;
`;

export const IconContainer = styled.View`
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
`;

export const LabelText = styled.Text<{ $color: string; $focused: boolean }>`
  color: ${({ $color }) => $color};
  font-size: ${LABEL_SIZE}px;
  line-height: 12px;
  text-align: center;
  letter-spacing: -0.1px;
  font-weight: ${({ $focused }) =>
    $focused ? typography.fontWeight.semibold : typography.fontWeight.medium};
`;

export const Badge = styled.View`
  position: absolute;
  top: -2px;
  right: -8px;
  background-color: ${colors.error};
  border-radius: 7px;
  min-width: 14px;
  height: 14px;
  align-items: center;
  justify-content: center;
  padding-horizontal: 3px;
`;

export const BadgeText = styled.Text`
  color: ${colors.white};
  font-size: 9px;
  font-weight: ${typography.fontWeight.bold};
  text-align: center;
`;
