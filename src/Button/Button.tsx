import { BUTTON_TOKENS, DEFAULT_BUTTON_VARIANT } from './constants';
import { ButtonContainer, ButtonLabel } from './styles';
import type { ButtonProps } from './types';

export function Button({
  children,
  variant = DEFAULT_BUTTON_VARIANT,
  disabled = false,
  activeOpacity = BUTTON_TOKENS.activeOpacity,
  textStyle,
  accessibilityRole = 'button',
  accessibilityState,
  ...touchableProps
}: ButtonProps) {
  return (
    <ButtonContainer
      {...touchableProps}
      $variant={variant}
      $isDisabled={disabled}
      disabled={disabled}
      activeOpacity={activeOpacity}
      accessibilityRole={accessibilityRole}
      accessibilityState={{ ...(accessibilityState ?? {}), disabled }}
    >
      <ButtonLabel $variant={variant} style={textStyle}>
        {children}
      </ButtonLabel>
    </ButtonContainer>
  );
}
