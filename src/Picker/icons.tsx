import Svg, { Circle, Path } from 'react-native-svg';
import { HEADER_CHEVRON_COLOR, SEARCH_ICON_COLOR } from './constants';

export function BackChevron() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 18L9 12L15 6"
        stroke={HEADER_CHEVRON_COLOR}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SearchIcon() {
  return (
    <Svg width={17} height={17} viewBox="0 0 17 17" fill="none">
      <Circle
        cx={7.5}
        cy={7.5}
        r={5.75}
        stroke={SEARCH_ICON_COLOR}
        strokeWidth={1.5}
      />
      <Path
        d="M11.5 11.5L15 15"
        stroke={SEARCH_ICON_COLOR}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}
