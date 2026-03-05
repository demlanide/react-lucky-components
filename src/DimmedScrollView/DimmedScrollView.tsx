import { forwardRef, useMemo } from 'react';
import { ScrollView } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import {
  BottomDimOverlay,
  LeftDimOverlay,
  RightDimOverlay,
  Root,
  TopDimOverlay,
} from './styles';
import type { DimmedScrollViewProps } from './types';

const DEFAULT_DIM_COLOR = '#000000';
const DEFAULT_DIM_HEIGHT = 28;
const DEFAULT_DIM_OPACITY = 0.12;

export const DimmedScrollView = forwardRef<ScrollView, DimmedScrollViewProps>(
  function DimmedScrollView(
    {
      containerStyle,
      showTopDim = true,
      showBottomDim = true,
      topDimHeight = DEFAULT_DIM_HEIGHT,
      bottomDimHeight = DEFAULT_DIM_HEIGHT,
      dimColor = DEFAULT_DIM_COLOR,
      topDimOpacity = DEFAULT_DIM_OPACITY,
      bottomDimOpacity = DEFAULT_DIM_OPACITY,
      children,
      ...scrollViewProps
    },
    ref,
  ) {
    const isHorizontal = scrollViewProps.horizontal === true;

    const gradientKey = useMemo(
      () => Math.random().toString(36).slice(2, 10),
      [],
    );

    const topGradientId = `dimmed-scroll-top-${gradientKey}`;
    const bottomGradientId = `dimmed-scroll-bottom-${gradientKey}`;
    const gradientDirection = isHorizontal
      ? { x1: '0', y1: '0', x2: '1', y2: '0' }
      : { x1: '0', y1: '0', x2: '0', y2: '1' };

    return (
      <Root style={containerStyle}>
        <ScrollView ref={ref} {...scrollViewProps}>
          {children}
        </ScrollView>

        {showTopDim && topDimHeight > 0 && (
          isHorizontal ? (
            <LeftDimOverlay $width={topDimHeight}>
              <Svg width="100%" height="100%">
                <Defs>
                  <LinearGradient id={topGradientId} {...gradientDirection}>
                    <Stop offset="0%" stopColor={dimColor} stopOpacity={topDimOpacity} />
                    <Stop offset="100%" stopColor={dimColor} stopOpacity={0} />
                  </LinearGradient>
                </Defs>
                <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${topGradientId})`} />
              </Svg>
            </LeftDimOverlay>
          ) : (
            <TopDimOverlay $height={topDimHeight}>
              <Svg width="100%" height="100%">
                <Defs>
                  <LinearGradient id={topGradientId} {...gradientDirection}>
                    <Stop offset="0%" stopColor={dimColor} stopOpacity={topDimOpacity} />
                    <Stop offset="100%" stopColor={dimColor} stopOpacity={0} />
                  </LinearGradient>
                </Defs>
                <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${topGradientId})`} />
              </Svg>
            </TopDimOverlay>
          )
        )}

        {showBottomDim && bottomDimHeight > 0 && (
          isHorizontal ? (
            <RightDimOverlay $width={bottomDimHeight}>
              <Svg width="100%" height="100%">
                <Defs>
                  <LinearGradient id={bottomGradientId} {...gradientDirection}>
                    <Stop offset="0%" stopColor={dimColor} stopOpacity={0} />
                    <Stop offset="100%" stopColor={dimColor} stopOpacity={bottomDimOpacity} />
                  </LinearGradient>
                </Defs>
                <Rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  fill={`url(#${bottomGradientId})`}
                />
              </Svg>
            </RightDimOverlay>
          ) : (
            <BottomDimOverlay $height={bottomDimHeight}>
              <Svg width="100%" height="100%">
                <Defs>
                  <LinearGradient id={bottomGradientId} {...gradientDirection}>
                    <Stop offset="0%" stopColor={dimColor} stopOpacity={0} />
                    <Stop offset="100%" stopColor={dimColor} stopOpacity={bottomDimOpacity} />
                  </LinearGradient>
                </Defs>
                <Rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  fill={`url(#${bottomGradientId})`}
                />
              </Svg>
            </BottomDimOverlay>
          )
        )}
      </Root>
    );
  },
);
