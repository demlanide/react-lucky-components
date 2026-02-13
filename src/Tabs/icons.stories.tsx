import type { Meta, StoryObj } from '@storybook/react';
import {
  GroupTabIcon,
  ActivityTabIcon,
  AccountTabIcon,
} from './icons';

const meta: Meta = {
  title: 'Tabs/Icons',
  tags: ['autodocs'],
};

export default meta;

const size = 24;
const color = '#404040';

export const GroupIcon: StoryObj = {
  render: () => <GroupTabIcon color={color} size={size} />,
};

export const ActivityIcon: StoryObj = {
  render: () => <ActivityTabIcon color={color} size={size} />,
};

export const AccountIcon: StoryObj = {
  render: () => <AccountTabIcon color={color} size={size} />,
};

export const AllIcons: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <GroupTabIcon color={color} size={size} />
      <ActivityTabIcon color={color} size={size} />
      <AccountTabIcon color={color} size={size} />
    </div>
  ),
};

export const PrimaryColor: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <GroupTabIcon color="#007AFF" size={size} />
      <ActivityTabIcon color="#007AFF" size={size} />
      <AccountTabIcon color="#007AFF" size={size} />
    </div>
  ),
};
