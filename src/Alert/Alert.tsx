import { ALERT_TOKENS } from './constants';
import {
  AlertCard,
  AlertWrapper,
  ContentContainer,
  DescriptionText,
  EmojiContainer,
  EmojiText,
  TitleText,
} from './styles';
import type { AlertProps } from './types';

export function Alert({
  title,
  description,
  emoji,
  style,
  titleStyle,
  descriptionStyle,
}: AlertProps) {
  return (
    <AlertWrapper style={style}>
      <AlertCard>
        <ContentContainer>
          <TitleText style={titleStyle}>{title}</TitleText>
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
    </AlertWrapper>
  );
}
