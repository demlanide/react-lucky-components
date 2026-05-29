import styled from 'styled-components/native';
import { BIG_INPUT_TOKENS } from './constants';

export const Container = styled.View`
  width: 100%;
  align-items: center;
  justify-content: center;
  padding-top: ${BIG_INPUT_TOKENS.topPadding}px;
  padding-bottom: ${BIG_INPUT_TOKENS.bottomPadding}px;
`;

export const Title = styled.Text`
  margin-bottom: 12px;
  color: #738295;
  text-align: center;

  font-family: "SB Sans Text";
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: -0.32px;
`;

export const ValueRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  margin-bottom: 4px;
`;

export const ValueInput = styled.TextInput<{ $isNumeral: boolean }>`
  font-family: 'SF Pro';
  font-size: 34px;
  font-weight: 700;
  line-height: 40px;
  letter-spacing: 0.4;
  color: #2C2C2C;
  text-align: right;
  min-width: ${({ $isNumeral }) => ($isNumeral ? `${BIG_INPUT_TOKENS.minInputWidth}px` : '0px')};
  max-width: ${({ $isNumeral }) => ($isNumeral ? `${BIG_INPUT_TOKENS.maxInputWidth}px` : '100%')};
  padding-right: 8px;
  padding-vertical: 0;
  margin: 0;
`;

export const DetailTrigger = styled.Pressable<{ $disabled: boolean }>`
  flex-direction: row;
  align-items: center;
  min-height: 40px;
  gap: ${BIG_INPUT_TOKENS.detailGap}px;
  opacity: ${({ $disabled }) => ($disabled ? 0.9 : 1)};
`;

export const DetailText = styled.Text`
  font-family: 'SF Pro';
  font-size: 34px;
  font-weight: 700;
  line-height: 40px;
  letter-spacing: -2px;
  color: #1C1C1E;
`;

export const Underline = styled.View`
  margin-top: 8px;
  width: 84%;
  height: ${BIG_INPUT_TOKENS.underlineHeight}px;
  border-radius: ${BIG_INPUT_TOKENS.underlineHeight}px;
  background-color: ${BIG_INPUT_TOKENS.underlineColor};
`;

export const DetailPickerSheetBackdrop = styled.View`
  flex: 1;
  justify-content: flex-end;
`;

export const DetailPickerOverlay = styled.Pressable`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
`;

export const DetailPickerContainer = styled.View<{ $keyboardInset: number }>`
  background-color: #eff4f7;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  overflow: hidden;
  padding-bottom: ${({ $keyboardInset }) => $keyboardInset}px;
`;
