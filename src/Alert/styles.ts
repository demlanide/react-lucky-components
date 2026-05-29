import styled from 'styled-components/native';
import { ALERT_TOKENS } from './constants';

type AlertType = 'info' | 'error' | 'promo';

export const AlertWrapper = styled.View`
  position: relative;
`;

export const AlertCard = styled.View<{ type: AlertType }>`
  background-color: ${({ type }) => {
    if (type === 'promo') return 'transparent';
    if (type === 'error') return ALERT_TOKENS.backgroundColorError;
    return ALERT_TOKENS.backgroundColor;
  }};
  border-radius: ${ALERT_TOKENS.borderRadius}px;
  padding: ${({ type }) =>
    type === 'promo' ? ALERT_TOKENS.paddingPromo : ALERT_TOKENS.padding}px;
  border-width: ${({ type }) =>
    type === 'promo' ? `${ALERT_TOKENS.promo.borderWidth}px` : '0px'};
  border-color: ${ALERT_TOKENS.promo.borderColor};
  border-style: solid;
  overflow: ${({ type }) => (type === 'promo' ? 'hidden' : 'visible')};
  shadow-color: ${ALERT_TOKENS.shadowColor};
  shadow-offset: ${ALERT_TOKENS.shadowOffset.width}px ${ALERT_TOKENS.shadowOffset.height}px;
  shadow-opacity: ${ALERT_TOKENS.shadowOpacity};
  shadow-radius: ${ALERT_TOKENS.shadowRadius}px;
  elevation: ${ALERT_TOKENS.elevation};
`;

export const GradientLayer = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;

export const CardContentRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${ALERT_TOKENS.actionButton.gap}px;
`;

export const ContentFlex = styled.View`
  flex: 1;
`;

export const ActionButton = styled.TouchableOpacity`
  background-color: ${ALERT_TOKENS.actionButton.backgroundColor};
  border-radius: ${ALERT_TOKENS.actionButton.borderRadius}px;
  padding-horizontal: ${ALERT_TOKENS.actionButton.paddingHorizontal}px;
  padding-vertical: ${ALERT_TOKENS.actionButton.paddingVertical}px;
`;

export const ActionButtonLabel = styled.Text`
  font-family: ${ALERT_TOKENS.actionButton.fontFamily};
  font-size: ${ALERT_TOKENS.actionButton.fontSize}px;
  font-weight: ${ALERT_TOKENS.actionButton.fontWeight};
  line-height: ${ALERT_TOKENS.actionButton.lineHeight}px;
  letter-spacing: ${ALERT_TOKENS.actionButton.letterSpacing}px;
  color: ${ALERT_TOKENS.actionButton.textColor};
`;

export const ContentContainer = styled.View<{ $trailingDecoration: 'none' | 'emoji' | 'image' }>`
  gap: ${ALERT_TOKENS.titleDescriptionGap}px;
  padding-right: ${({ $trailingDecoration }) => {
    if ($trailingDecoration === 'image') return `${ALERT_TOKENS.contentPaddingRightWithImage}px`;
    if ($trailingDecoration === 'emoji') return `${ALERT_TOKENS.contentPaddingRightWithEmoji}px`;
    return '0px';
  }};
`;

export const TitleText = styled.Text<{ type: AlertType }>`
  font-family: ${ALERT_TOKENS.titleTypography.fontFamily};
  font-size: ${({ type }) =>
    type === 'promo' ? ALERT_TOKENS.promoTitleTypography.fontSize : ALERT_TOKENS.titleTypography.fontSize}px;
  font-weight: ${({ type }) =>
    type === 'promo' ? ALERT_TOKENS.promoTitleTypography.fontWeight : ALERT_TOKENS.titleTypography.fontWeight};
  line-height: ${({ type }) =>
    type === 'promo' ? ALERT_TOKENS.promoTitleTypography.lineHeight : ALERT_TOKENS.titleTypography.lineHeight}px;
  letter-spacing: ${({ type }) =>
    type === 'promo' ? ALERT_TOKENS.promoTitleTypography.letterSpacing : ALERT_TOKENS.titleTypography.letterSpacing}px;
  color: ${({ type }) => (type === 'promo' ? ALERT_TOKENS.promo.textColor : ALERT_TOKENS.textColor)};
`;

export const DescriptionText = styled.Text<{ type: AlertType }>`
  font-family: ${ALERT_TOKENS.descriptionTypography.fontFamily};
  font-size: ${ALERT_TOKENS.descriptionTypography.fontSize}px;
  font-weight: ${ALERT_TOKENS.descriptionTypography.fontWeight};
  line-height: ${ALERT_TOKENS.descriptionTypography.lineHeight}px;
  letter-spacing: ${ALERT_TOKENS.descriptionTypography.letterSpacing}px;
  color: ${({ type }) => (type === 'promo' ? ALERT_TOKENS.promo.textColor : ALERT_TOKENS.textColor)};
`;

export const EmojiContainer = styled.View`
  position: absolute;
  top: ${ALERT_TOKENS.emoji.topOffset}px;
  right: ${ALERT_TOKENS.emoji.rightOffset}px;
`;

export const EmojiText = styled.Text`
  font-size: ${ALERT_TOKENS.emoji.fontSize}px;
  line-height: ${ALERT_TOKENS.emoji.lineHeight}px;
`;

export const ImageContainer = styled.View`
  position: absolute;
  top: -45px;
  right: ${ALERT_TOKENS.emoji.rightOffset}px;
`;
