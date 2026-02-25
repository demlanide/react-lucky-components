import { ICON_DEFAULT_COLORS, ICON_DEFAULT_SIZES } from './defaults';
import { ICON_REGISTRY } from './registry';
import type { IconProps } from './types';

export { iconNames } from './types';
export type { IconName, IconProps } from './types';

export function Icon({
  name,
  color,
  size,
  width,
  height,
  strokeWidth,
  ...svgProps
}: IconProps) {
  const defaultSize = ICON_DEFAULT_SIZES[name];
  const resolvedWidth = size ?? width ?? defaultSize.width;
  const resolvedHeight = size ?? height ?? defaultSize.height;
  const resolvedColor = color ?? ICON_DEFAULT_COLORS[name];

  return ICON_REGISTRY[name]({
    width: resolvedWidth,
    height: resolvedHeight,
    color: resolvedColor,
    strokeWidth,
    ...svgProps,
  });
}
