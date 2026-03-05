import styled from 'styled-components/native';

export const Root = styled.View`
  position: relative;
`;

export const TopDimOverlay = styled.View.attrs({ pointerEvents: 'none' })<{
  $height: number;
}>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: ${({ $height }) => `${$height}px`};
`;

export const BottomDimOverlay = styled.View.attrs({ pointerEvents: 'none' })<{
  $height: number;
}>`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${({ $height }) => `${$height}px`};
`;

export const LeftDimOverlay = styled.View.attrs({ pointerEvents: 'none' })<{
  $width: number;
}>`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: ${({ $width }) => `${$width}px`};
`;

export const RightDimOverlay = styled.View.attrs({ pointerEvents: 'none' })<{
  $width: number;
}>`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: ${({ $width }) => `${$width}px`};
`;
