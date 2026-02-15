import styled from 'styled-components/native';
import { typography } from '../theme';

export const DEFAULT_AVATAR_SIZE = 40;
export const FALLBACK_INITIALS = '?';

export const AVATAR_COLORS = {
  background: '#E5E5EA',
  text: '#1C1C1E',
  border: '#FFFFFF',
  editBadgeBackground: '#2C2C2C',
  editBadgeIcon: '#FFFFFF',
} as const;

export const Wrapper = styled.View`
  align-items: center;
`;

export const Container = styled.View<{ size: number }>`
  position: relative;
  width: ${({ size }) => `${size}px`};
  height: ${({ size }) => `${size}px`};
`;

export const TopRightShape = styled.Image`
  position: absolute;
  width: 108px;
  height: 109px;
  top: -36px;
  right: -35px;
  z-index: 10;
`;

export const BottomLeftShape = styled.Image`
  position: absolute;
  width: 88px;
  height: 89px;
  left: -13px;
  bottom: -13px;
  z-index: 10;
`;

export const AvatarContent = styled.View<{ size: number, backgroundColor: string, borderColor: string }>`
  width: ${({ size }) => `${size}px`};
  height: ${({ size }) => `${size}px`};
  border-radius: ${({ size }) => `${size / 2}px`};
  background-color: ${({ backgroundColor }) => backgroundColor};
  border-width: 1px;
  border-color: ${({ borderColor }) => borderColor};
  overflow: hidden;
`;

export const AvatarImage = styled.Image<{ size: number,  }>`
  width: ${({ size }) => `${size}px`};
  height: ${({ size }) => `${size}px`};
`;

export const AvatarInitials = styled.Text<{ size: number, textColor: string }>`
  font-size: ${({ size }) => `${Math.max(12, Math.floor(size * 0.4))}px`};
  color: ${({ textColor }) => textColor};
  font-weight: ${typography.fontWeight.semibold};
  text-align: center;
  line-height: ${({ size }) => `${size}px`};
`;

export const EditBadge = styled.View<{ size: number, backgroundColor: string, borderColor: string }>`
  border-radius: 100%;
  right: 10px;
  bottom: 10px;
  padding: 12px;
  position: absolute;
  z-index: 2;
  justify-content: center;
  align-items: center;
  background-color: ${({ backgroundColor }) => backgroundColor};
  border-width: 1px;
  border-color: ${({ borderColor }) => borderColor};
`;

export const AvatarNameContainer = styled.View`
  margin-top: 16px;
`;

export const AvatarName = styled.Text`
  overflow: hidden;
  color: #2C2C2C;
  text-overflow: ellipsis;
  text-align: center;
  font-family: "SF Pro";
  font-size: 32px;
  font-weight: 590;
  letter-spacing: 0.16px;
  margin-bottom: 4px;
`;

export const AvatarEmail = styled.Text`
  overflow: hidden;
  color: #738295;
  text-align: center;
  text-overflow: ellipsis;
  font-family: "SF Pro";
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0.08px;
`;
