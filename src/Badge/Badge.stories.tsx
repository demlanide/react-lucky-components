import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';
import { Icon } from '../Icon';

const meta: Meta<typeof Badge> = {
  title: 'Badge',
  component: Badge,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 360, padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    children: 'Text',
  },
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Primary: Story = {};

export const PrimaryWithIcons: Story = {
  args: {
    iconLeft: <Icon name="close" size={24} />,
    iconRight: <Icon name="close" size={24} />,
  },
};

export const PrimaryWithLeftIcon: Story = {
  args: {
    iconLeft: <Icon name="close" size={24} />,
  },
};

export const PrimaryWithRightIcon: Story = {
  args: {
    iconRight: <Icon name="close" size={24} />,
  },
};

export const Invers: Story = {
  args: {
    variant: 'invers',
  },
};

export const InversWithIcons: Story = {
  args: {
    variant: 'invers',
    iconLeft: <Icon name="close" size={24} />,
    iconRight: <Icon name="close" size={24} />,
  },
};

export const InversWithLeftIcon: Story = {
  args: {
    variant: 'invers',
    iconLeft: <Icon name="close" size={24} />,
  },
};

export const InversWithRightIcon: Story = {
  args: {
    variant: 'invers',
    iconRight: <Icon name="close" size={24} />,
  },
};
