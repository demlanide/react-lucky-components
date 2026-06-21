import { Animated } from 'react-native';
import styled from 'styled-components/native';
import { INPUT_TOKENS } from './constants';

export type InputState = 'default' | 'focused' | 'error';

const BORDER_COLOR_BY_STATE: Record<InputState, string> = {
  default: INPUT_TOKENS.borderColor.default,
  focused: INPUT_TOKENS.borderColor.focused,
  error: INPUT_TOKENS.borderColor.error,
};

export const Container = styled.View`
  width: 100%;
  gap: ${INPUT_TOKENS.containerGap}px;
`;

export const InputWrapper = styled.View<{
  $state: InputState;
  $isDisabled: boolean;
}>`
  height: ${INPUT_TOKENS.wrapperHeight}px;
  border-width: ${INPUT_TOKENS.borderWidth}px;
  border-radius: ${INPUT_TOKENS.borderRadius}px;
  border-color: ${INPUT_TOKENS.borderColor.default};
  background-color: ${({ $isDisabled }) =>
    $isDisabled ? INPUT_TOKENS.backgroundColor.disabled : INPUT_TOKENS.backgroundColor.default};
  opacity: ${({ $isDisabled }) => ($isDisabled ? INPUT_TOKENS.disabledOpacity : 1)};
  padding-horizontal: ${INPUT_TOKENS.paddingHorizontal}px;
  padding-vertical: ${INPUT_TOKENS.paddingVertical}px;
  position: relative;
  justify-content: flex-end;
  padding-bottom: 8px;
`;

/** Animated wrapper — moves vertically between centered and floated position */
export const AnimatedPlaceholderWrap = styled(Animated.View)`
  position: absolute;
  left: ${INPUT_TOKENS.paddingHorizontal}px;
  right: ${INPUT_TOKENS.paddingHorizontal}px;
  top: 0;
  overflow: visible;
`;

/** Inline placeholder text (input font size) — visible when empty */
export const PlaceholderText = styled.Text`
  font-family: ${INPUT_TOKENS.input.fontFamily};
  font-size: ${INPUT_TOKENS.input.fontSize}px;
  font-weight: ${INPUT_TOKENS.input.fontWeight};
  line-height: ${INPUT_TOKENS.input.lineHeight}px;
  letter-spacing: ${INPUT_TOKENS.input.letterSpacing}px;
  color: ${INPUT_TOKENS.input.placeholderColor};
  flex-shrink: 1;
  padding-right: 2px;
`;

export const RequiredAsterisk = styled.Text`
  font-family: ${INPUT_TOKENS.input.fontFamily};
  font-size: ${INPUT_TOKENS.input.fontSize}px;
  font-weight: ${INPUT_TOKENS.input.fontWeight};
  line-height: ${INPUT_TOKENS.input.lineHeight}px;
  letter-spacing: ${INPUT_TOKENS.input.letterSpacing}px;
  color: ${INPUT_TOKENS.requiredAsteriskColor};
  margin-left: 2px;
`;

/** Floating placeholder text (smaller) — visible when field has value or focus */
export const FloatingPlaceholderText = styled.Text`
  font-family: ${INPUT_TOKENS.input.supportingFontFamily};
  font-size: ${INPUT_TOKENS.floatingPlaceholder.fontSize}px;
  font-weight: ${INPUT_TOKENS.floatingPlaceholder.fontWeight};
  line-height: ${INPUT_TOKENS.floatingPlaceholder.lineHeight}px;
  letter-spacing: ${INPUT_TOKENS.floatingPlaceholder.letterBigSpacing}px;
  color: ${INPUT_TOKENS.floatingPlaceholder.color};
  flex-shrink: 1;
  padding-right: 2px;
`;

export const FloatingRequiredAsterisk = styled.Text`
  font-family: ${INPUT_TOKENS.floatingPlaceholder.fontFamily};
  font-size: ${INPUT_TOKENS.floatingPlaceholder.fontSize}px;
  font-weight: ${INPUT_TOKENS.floatingPlaceholder.fontWeight};
  line-height: ${INPUT_TOKENS.floatingPlaceholder.lineHeight}px;
  letter-spacing: ${INPUT_TOKENS.floatingPlaceholder.letterSpacing}px;
  color: ${INPUT_TOKENS.requiredAsteriskColor};
  margin-left: 2px;
`;

export const InputRow = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const RightIconWrap = styled.View`
  position: absolute;
  right: ${INPUT_TOKENS.paddingHorizontal}px;
  top: 0;
  bottom: 0;
  width: 24px;
  align-items: center;
  justify-content: center;
`;

export const StyledInput = styled.TextInput`
  font-family: ${INPUT_TOKENS.input.fontFamily};
  font-size: ${INPUT_TOKENS.input.fontSize}px;
  font-weight: ${INPUT_TOKENS.input.fontWeight};
  line-height: ${INPUT_TOKENS.input.lineHeight}px;
  letter-spacing: ${INPUT_TOKENS.input.letterSpacing}px;
  color: ${INPUT_TOKENS.input.color};
  padding: 0;
  margin: 0;
`;

// Read-only value rendered as Text (not TextInput) so a long value can be
// tail-truncated with an ellipsis — TextInput cannot ellipsize. Mirrors StyledInput's type.
export const StyledValueText = styled.Text`
  font-family: ${INPUT_TOKENS.input.fontFamily};
  font-size: ${INPUT_TOKENS.input.fontSize}px;
  font-weight: ${INPUT_TOKENS.input.fontWeight};
  line-height: ${INPUT_TOKENS.input.lineHeight}px;
  letter-spacing: ${INPUT_TOKENS.input.letterSpacing}px;
  color: ${INPUT_TOKENS.input.color};
  padding: 0;
  margin: 0;
`;

export const SupportingText = styled.Text<{ $isError: boolean }>`
  font-family: ${INPUT_TOKENS.supporting.fontFamily};
  font-size: ${INPUT_TOKENS.supporting.fontSize}px;
  font-weight: ${INPUT_TOKENS.supporting.fontWeight};
  line-height: ${INPUT_TOKENS.supporting.lineHeight}px;
  letter-spacing: ${INPUT_TOKENS.supporting.letterSpacing}px;
  color: ${({ $isError }) =>
    $isError ? INPUT_TOKENS.supporting.color.error : INPUT_TOKENS.supporting.color.helper};
`;
