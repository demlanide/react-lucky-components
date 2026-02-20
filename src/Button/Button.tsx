import { BUTTON_TOKENS, DEFAULT_BUTTON_VARIANT } from './constants';
import { ButtonContainer, ButtonLabel, ContentRow, IconWrap } from './styles';
import type { ButtonProps } from './types';

export function Button({
  children,
  variant = DEFAULT_BUTTON_VARIANT,
  disabled = false,
  fullWidth = false,
  iconLeft,
  iconRight,
  style,
  activeOpacity = BUTTON_TOKENS.activeOpacity,
  textStyle,
  accessibilityRole = 'button',
  accessibilityState,
  ...touchableProps
}: ButtonProps) {
  const isTextLabel = typeof children === 'string' || typeof children === 'number';

  return (
    <ButtonContainer
      {...touchableProps}
      $variant={variant}
      $isDisabled={disabled}
      $fullWidth={fullWidth}
      disabled={disabled}
      activeOpacity={activeOpacity}
      accessibilityRole={accessibilityRole}
      accessibilityState={{ ...(accessibilityState ?? {}), disabled }}
      style={style}
    >
      <ContentRow>
        {iconLeft != null && <IconWrap>{iconLeft}</IconWrap>}
        {isTextLabel ? (
          <ButtonLabel $variant={variant} style={textStyle}>
            {children}
          </ButtonLabel>
        ) : (
          children
        )}
        {iconRight != null && <IconWrap>{iconRight}</IconWrap>}
      </ContentRow>
    </ButtonContainer>
  );
}
