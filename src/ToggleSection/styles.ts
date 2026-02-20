import { Animated, Pressable } from 'react-native';
import styled from 'styled-components/native';

const TEXT_PRIMARY = '#2C2C2C';
const TEXT_SECONDARY = '#738295';

/* ── Outer card ────────────────────────────────────────────────────── */

export const Card = styled.View`
  background-color: #ffffff;
  border-radius: 24px;
  overflow: hidden;
`;

/* ── Header row ────────────────────────────────────────────────────── */

export const Header = styled(Pressable)<{ $disabled?: boolean }>`
  flex-direction: row;
  align-items: center;
  padding: 16px;
  gap: 8px;
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
`;

export const HeaderLeading = styled.View`
  flex: 1;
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

/* ── Collapsible content ───────────────────────────────────────────── */

export const ContentClip = styled(Animated.View)`
  overflow: hidden;
`;

export const ContentPadding = styled.View`
  padding: 0px 16px 16px;
`;

export const ContentBackground = styled.View`
  background-color: #eff4f7;
  border-radius: 12px;
  overflow: hidden;
`;
