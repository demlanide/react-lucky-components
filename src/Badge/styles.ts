import styled from 'styled-components/native';
import { BADGE_TOKENS, BADGE_VARIANT_COLORS } from './constants';
import type { BadgeVariant } from './types';

export const BadgeContainer = styled.View<{
  $variant: BadgeVariant;
  $hasIcons: boolean;
}>`
  flex-direction: row;
  align-items: center;
  align-self: flex-start;
  flex-shrink: 0;
  flex-grow: 0;
  padding: ${BADGE_TOKENS.paddingVertical}px ${BADGE_TOKENS.paddingHorizontal}px;
  border-radius: ${BADGE_TOKENS.borderRadius}px;
  gap: ${({ $hasIcons }) => ($hasIcons ? BADGE_TOKENS.gap : 0)}px;
  background-color: ${({ $variant }) =>
    BADGE_VARIANT_COLORS[$variant].backgroundColor};
`;

export const IconWrap = styled.View`
  align-items: center;
  justify-content: center;
  width: ${BADGE_TOKENS.iconSize}px;
  height: ${BADGE_TOKENS.iconSize}px;
  overflow: hidden;
`;

export const BadgeLabel = styled.Text<{ $variant: BadgeVariant }>`
  font-family: ${BADGE_TOKENS.typography.fontFamily};
  font-size: ${BADGE_TOKENS.typography.fontSize}px;
  font-weight: ${BADGE_TOKENS.typography.fontWeight};
  line-height: ${BADGE_TOKENS.typography.lineHeight}px;
  text-align: center;
  color: ${({ $variant }) => BADGE_VARIANT_COLORS[$variant].textColor};
`;
