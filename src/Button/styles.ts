import styled from 'styled-components/native';
import { BUTTON_TOKENS, BUTTON_VARIANT_COLORS } from './constants';
import type { ButtonVariant } from './types';

export const ButtonContainer = styled.TouchableOpacity<{
  $variant: ButtonVariant;
  $isDisabled: boolean;
}>`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: ${BUTTON_TOKENS.paddingVertical}px ${BUTTON_TOKENS.paddingHorizontal}px;
  border-radius: ${BUTTON_TOKENS.borderRadius}px;
  gap: ${BUTTON_TOKENS.gap}px;
  overflow: hidden;
  background-color: ${({ $variant, $isDisabled }) =>
    $isDisabled
      ? BUTTON_VARIANT_COLORS[$variant].disabledBackgroundColor
      : BUTTON_VARIANT_COLORS[$variant].backgroundColor};
`;

export const ButtonLabel = styled.Text<{ $variant: ButtonVariant }>`
  font-family: ${BUTTON_TOKENS.typography.fontFamily};
  font-size: ${BUTTON_TOKENS.typography.fontSize}px;
  font-weight: ${BUTTON_TOKENS.typography.fontWeight};
  line-height: ${BUTTON_TOKENS.typography.lineHeight}px;
  letter-spacing: ${BUTTON_TOKENS.typography.letterSpacing}px;
  color: ${({ $variant }) => BUTTON_VARIANT_COLORS[$variant].textColor};
`;
