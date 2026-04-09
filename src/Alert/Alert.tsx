import { Image } from 'react-native';
import { ALERT_TOKENS } from './constants';
import {
  AlertCard,
  AlertWrapper,
  ContentContainer,
  DescriptionText,
  EmojiContainer,
  EmojiText,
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
}: AlertProps) {
  const trailingDecoration = image != null ? 'image' : emoji != null ? 'emoji' : 'none';

  return (
    <AlertWrapper style={style}>
      <AlertCard type={type}>
        <ContentContainer $trailingDecoration={trailingDecoration}>
          {title != null && (
            <TitleText style={titleStyle}>{title}</TitleText>
          )}
          {description != null && (
            <DescriptionText style={descriptionStyle}>
              {description}
            </DescriptionText>
          )}
        </ContentContainer>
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
