import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
  component: Switch,
  title: 'Switch',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: {
    value: false,
    onValueChange: (v) => console.log('value', v),
  },
};

export const On: Story = {
  args: {
    value: true,
    onValueChange: (v) => console.log('value', v),
  },
};

export const Disabled: Story = {
  args: {
    value: false,
    disabled: true,
  },
};

export const DisabledOn: Story = {
  args: {
    value: true,
    disabled: true,
  },
};

export const WithTitle: Story = {
  args: {
    value: false,
    title: 'Notifications',
    onValueChange: (v) => console.log('value', v),
  },
};

export const WithTitleAndSubtitle: Story = {
  args: {
    value: true,
    title: 'Dark mode',
    subtitle: 'Use system or manual setting',
    onValueChange: (v) => console.log('value', v),
  },
};

export const CustomColors: Story = {
  args: {
    value: true,
    activeTrackColor: '#6366f1',
    inactiveTrackColor: '#e2e8f0',
    thumbColor: '#fff',
    onValueChange: (v) => console.log('value', v),
  },
};
