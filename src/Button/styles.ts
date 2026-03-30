import styled from 'styled-components/native';
import { BUTTON_TOKENS, BUTTON_VARIANT_COLORS } from './constants';
import type { ButtonVariant } from './types';

export const ButtonContainer = styled.TouchableOpacity<{
  $variant: ButtonVariant;
  $isDisabled: boolean;
  $fullWidth: boolean;
}>`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  min-height: ${BUTTON_TOKENS.minHeight}px;
  padding: ${BUTTON_TOKENS.paddingVertical}px ${BUTTON_TOKENS.paddingHorizontal}px;
  border-radius: ${BUTTON_TOKENS.borderRadius}px;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  overflow: hidden;
  background-color: ${({ $variant, $isDisabled }) =>
    $isDisabled
      ? BUTTON_VARIANT_COLORS[$variant].disabledBackgroundColor
      : BUTTON_VARIANT_COLORS[$variant].backgroundColor};
  opacity: ${({ $variant, $isDisabled }) =>
    $variant === 'secondary' && $isDisabled ? 0.55 : 1};
`;

export const ContentRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${BUTTON_TOKENS.gap}px;
`;

export const IconWrap = styled.View`
  align-items: center;
  justify-content: center;
`;

export const ButtonLabel = styled.Text<{ $variant: ButtonVariant }>`
  font-family: 'SF Pro';
  font-size: ${BUTTON_TOKENS.typography.fontSize}px;
  font-weight: ${BUTTON_TOKENS.typography.fontWeight};
  line-height: ${BUTTON_TOKENS.typography.lineHeight}px;
  letter-spacing: ${BUTTON_TOKENS.typography.letterSpacing}px;
  color: ${({ $variant }) => BUTTON_VARIANT_COLORS[$variant].textColor};
`;
