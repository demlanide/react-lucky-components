import { DEFAULT_BADGE_VARIANT } from './constants';
import { BadgeContainer, BadgeLabel, IconWrap } from './styles';
import type { BadgeProps } from './types';

export function Badge({
  children,
  variant = DEFAULT_BADGE_VARIANT,
  iconLeft,
  iconRight,
  style,
  textStyle,
}: BadgeProps) {
  const isTextLabel = typeof children === 'string' || typeof children === 'number';
  const hasIcons = iconLeft != null || iconRight != null;

  return (
    <BadgeContainer $variant={variant} $hasIcons={hasIcons} style={style}>
      {iconLeft != null && <IconWrap>{iconLeft}</IconWrap>}
      {isTextLabel ? (
        <BadgeLabel $variant={variant} style={textStyle} numberOfLines={1}>
          {children}
        </BadgeLabel>
      ) : (
        children
      )}
      {iconRight != null && <IconWrap>{iconRight}</IconWrap>}
    </BadgeContainer>
  );
}
