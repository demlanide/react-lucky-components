import { Icon } from '../Icon';

/** Diamond / rhombus with soft rounded corners – "Group" tab (radius ~4) */
export const GroupTabIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="tab-group" color={color} size={size} />
);

/** Filled circle – "Activity" tab (already round) */
export const ActivityTabIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="tab-activity" color={color} size={size} />
);

/** Triangle with soft rounded corners – "Account" tab (radius ~3.5) */
export const AccountTabIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="tab-account" color={color} size={size} />
);
