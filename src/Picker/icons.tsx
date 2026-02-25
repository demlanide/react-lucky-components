import { HEADER_CHEVRON_COLOR, SEARCH_ICON_COLOR } from './constants';
import { Icon } from '../Icon';

export function BackChevron() {
  return <Icon name="chevron-left" color={HEADER_CHEVRON_COLOR} />;
}

export function SearchIcon() {
  return <Icon name="search" color={SEARCH_ICON_COLOR} />;
}
