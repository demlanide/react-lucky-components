import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Alert',
  component: Alert,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 420, padding: 32 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    title: 'Stay on top of group balances and updates',
    description: "Choose how often you'd like to receive reminders",
    emoji: '💡',
  },
};

export default meta;

type Story = StoryObj<typeof Alert>;

export const Default: Story = {};

export const WithoutEmoji: Story = {
  args: {
    emoji: undefined,
  },
};

export const TitleOnly: Story = {
  args: {
    description: undefined,
  },
};

export const CustomEmoji: Story = {
  args: {
    title: 'New feature available',
    description: 'Check out the latest updates in your account',
    emoji: '🎉',
  },
};

export const Promo: Story = {
  args: {
    type: 'promo',
    title: 'Пригласите участников группы',
    description: undefined,
    emoji: undefined,
  },
};

export const PromoWithAction: Story = {
  args: {
    type: 'promo',
    title: 'Пригласите участников группы',
    description: undefined,
    emoji: undefined,
    action: {
      label: 'Пригласить',
      onPress: () => console.log('invite pressed'),
    },
  },
};
