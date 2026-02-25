import type { Meta, StoryObj } from '@storybook/react';
import { Icon, iconNames } from './Icon';

const meta: Meta<typeof Icon> = {
  title: 'Icon',
  component: Icon,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ padding: 20 }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    name: { control: 'select', options: [...iconNames] },
    color: { control: 'color' },
    size: { control: { type: 'number', min: 8, max: 64, step: 1 } },
    strokeWidth: { control: { type: 'number', min: 0.5, max: 4, step: 0.5 } },
  },
  args: {
    name: 'tab-group',
    color: '#2C2C2C',
    size: 24,
  },
};

export default meta;

type Story = StoryObj<typeof Icon>;

export const Playground: Story = {};

export const Gallery: Story = {
  parameters: {
    controls: { include: ['color', 'size', 'strokeWidth'] },
  },
  render: ({ color, size, strokeWidth }) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(132px, 1fr))',
        gap: 12,
      }}
    >
      {iconNames.map((name) => (
        <div
          key={name}
          style={{
            border: '1px solid #e5e7eb',
            borderRadius: 10,
            minHeight: 92,
            padding: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            background: '#ffffff',
          }}
        >
          <Icon name={name} color={color} size={size} strokeWidth={strokeWidth} />
          <code style={{ fontSize: 11, color: '#334155' }}>{name}</code>
        </div>
      ))}
    </div>
  ),
};
