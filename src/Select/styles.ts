import styled from 'styled-components/native';
import { INPUT_TOKENS } from '../Input/constants';

export const Pressable = styled.Pressable`
  width: 100%;
`;

export const ModalContainer = styled.View`
  flex: 1;
  background-color: ${INPUT_TOKENS.backgroundColor.default};
`;

export const ValueText = styled.Text`
  font-family: ${INPUT_TOKENS.input.fontFamily};
  font-size: ${INPUT_TOKENS.input.fontSize}px;
  font-weight: ${INPUT_TOKENS.input.fontWeight};
  line-height: ${INPUT_TOKENS.input.lineHeight}px;
  letter-spacing: ${INPUT_TOKENS.input.letterSpacing}px;
  color: ${INPUT_TOKENS.input.color};
`;
