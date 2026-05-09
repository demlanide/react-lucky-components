import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Button',
  component: Button,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 360, padding: 16 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    children: 'Next',
    onPress: () => undefined,
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {};

export const PrimaryDisabled: Story = {
  args: {
    disabled: true,
  },
};

export const Muted: Story = {
  args: {
    variant: 'muted',
    children: 'Clear',
  },
};

export const PrimaryWithLeadingIcon: Story = {
  args: {
    fullWidth: true,
    iconLeft: '+',
    children: 'Create new group',
  },
};
