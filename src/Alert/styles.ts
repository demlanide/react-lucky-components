import { Platform } from 'react-native';
import styled from 'styled-components/native';
import { ALERT_TOKENS } from './constants';

export const AlertWrapper = styled.View`
  position: relative;
`;

export const AlertCard = styled.View<{ type: 'info' | 'error' }>`
  background-color: ${({ type }) => type === 'info' ? ALERT_TOKENS.backgroundColor : ALERT_TOKENS.backgroundColorError};
  border-radius: ${ALERT_TOKENS.borderRadius}px;
  padding: ${ALERT_TOKENS.padding}px;
  shadow-color: ${ALERT_TOKENS.shadowColor};
  shadow-offset: ${ALERT_TOKENS.shadowOffset.width}px ${ALERT_TOKENS.shadowOffset.height}px;
  shadow-opacity: ${ALERT_TOKENS.shadowOpacity};
  shadow-radius: ${ALERT_TOKENS.shadowRadius}px;
  elevation: ${ALERT_TOKENS.elevation};
  overflow: visible;
`;

export const ContentContainer = styled.View<{ $trailingDecoration: 'none' | 'emoji' | 'image' }>`
  gap: ${ALERT_TOKENS.titleDescriptionGap}px;
  padding-right: ${({ $trailingDecoration }) => {
    if ($trailingDecoration === 'image') return `${ALERT_TOKENS.contentPaddingRightWithImage}px`;
    if ($trailingDecoration === 'emoji') return `${ALERT_TOKENS.contentPaddingRightWithEmoji}px`;
    return '0px';
  }};
`;

export const TitleText = styled.Text`
  font-family: ${ALERT_TOKENS.titleTypography.fontFamily};
  font-size: ${ALERT_TOKENS.titleTypography.fontSize}px;
  font-weight: ${ALERT_TOKENS.titleTypography.fontWeight};
  line-height: ${ALERT_TOKENS.titleTypography.lineHeight}px;
  letter-spacing: ${ALERT_TOKENS.titleTypography.letterSpacing}px;
  color: ${ALERT_TOKENS.textColor};
`;

export const DescriptionText = styled.Text`
  font-family: ${ALERT_TOKENS.descriptionTypography.fontFamily};
  font-size: ${ALERT_TOKENS.descriptionTypography.fontSize}px;
  font-weight: ${ALERT_TOKENS.descriptionTypography.fontWeight};
  line-height: ${ALERT_TOKENS.descriptionTypography.lineHeight}px;
  letter-spacing: ${ALERT_TOKENS.descriptionTypography.letterSpacing}px;
  color: ${ALERT_TOKENS.textColor};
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
