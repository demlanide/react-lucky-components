import { Platform } from 'react-native';
import styled from 'styled-components/native';
import { INPUT_TOKENS } from '../Input/constants';

export const Pressable = styled.Pressable`
  width: 100%;
`;

export const SheetBackdrop = styled.View`
  flex: 1;
  justify-content: flex-end;
`;

export const Overlay = styled.Pressable`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
`;

export const ModalContainer = styled.View`
  background-color: ${INPUT_TOKENS.backgroundColor.default};
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  overflow: hidden;
`;

export const KeyboardInsetFill = styled.View`
  width: 100%;
  background-color: ${Platform.OS === 'ios' ? '#D1D2D8' : INPUT_TOKENS.backgroundColor.default};
`;

export const ValueText = styled.Text`
  font-family: ${INPUT_TOKENS.input.fontFamily};
  font-size: ${INPUT_TOKENS.input.fontSize}px;
  font-weight: ${INPUT_TOKENS.input.fontWeight};
  line-height: ${INPUT_TOKENS.input.lineHeight}px;
  letter-spacing: ${INPUT_TOKENS.input.letterSpacing}px;
  color: ${INPUT_TOKENS.input.color};
`;
