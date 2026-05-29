import { useId } from 'react';
import { Image } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { ALERT_TOKENS } from './constants';
import {
  ActionButton,
  ActionButtonLabel,
  AlertCard,
  AlertWrapper,
  CardContentRow,
  ContentContainer,
  ContentFlex,
  DescriptionText,
  EmojiContainer,
  EmojiText,
  GradientLayer,
  ImageContainer,
  TitleText,
} from './styles';
import type { AlertProps } from './types';

export function Alert({
  title,
  description,
  emoji,
  image,
  style,
  titleStyle,
  descriptionStyle,
  type = 'info',
  action,
}: AlertProps) {
  const trailingDecoration = image != null ? 'image' : emoji != null ? 'emoji' : 'none';
  const gradientId = `alert-promo-gradient-${useId()}`;

  return (
    <AlertWrapper style={style}>
      <AlertCard type={type}>
        {type === 'promo' && (
          <GradientLayer pointerEvents="none">
            <Svg width="100%" height="100%">
              <Defs>
                <LinearGradient
                  id={gradientId}
                  x1="0"
                  y1="0"
                  x2={String(ALERT_TOKENS.promo.gradientX2)}
                  y2={String(ALERT_TOKENS.promo.gradientY2)}
                >
                  <Stop
                    offset={ALERT_TOKENS.promo.gradientStartOffset}
                    stopColor={ALERT_TOKENS.promo.gradientStart}
                  />
                  <Stop
                    offset={ALERT_TOKENS.promo.gradientEndOffset}
                    stopColor={ALERT_TOKENS.promo.gradientEnd}
                  />
                </LinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${gradientId})`} />
            </Svg>
          </GradientLayer>
        )}
        <CardContentRow>
          <ContentFlex>
            <ContentContainer $trailingDecoration={trailingDecoration}>
              {title != null && (
                <TitleText type={type} style={titleStyle}>{title}</TitleText>
              )}
              {description != null && (
                <DescriptionText type={type} style={descriptionStyle}>
                  {description}
                </DescriptionText>
              )}
            </ContentContainer>
          </ContentFlex>
          {action != null && (
            <ActionButton onPress={action.onPress} activeOpacity={0.85} accessibilityLabel={action.label}>
              <ActionButtonLabel>{action.label}</ActionButtonLabel>
            </ActionButton>
          )}
        </CardContentRow>
      </AlertCard>
      {emoji != null && (
        <EmojiContainer
          style={{ transform: [{ rotate: ALERT_TOKENS.emoji.rotation }] }}
        >
          <EmojiText>{emoji}</EmojiText>
        </EmojiContainer>
      )}
      {image != null && (
        <ImageContainer>
          <Image source={image} style={{ width: 85, height: 85 }} />
        </ImageContainer>
      )}
    </AlertWrapper>
  );
}
