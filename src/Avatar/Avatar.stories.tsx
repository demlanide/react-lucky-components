import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';
const rombShape = require('./Shapes/romb.png');

const meta: Meta<typeof Avatar> = {
  component: Avatar,
  title: 'Avatar',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Initials: Story = {
  args: {
    name: 'Jane Doe',
  },
};

export const WithImage: Story = {
  args: {
    name: 'John Smith',
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    },
  },
};

export const Large: Story = {
  args: {
    name: 'Alex Morgan',
    size: 200,
  },
};

export const LargeWithImage: Story = {
  args: {
    name: 'Alex Morgan',
    size: 200,
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    },
  },
};

export const Editable: Story = {
  args: {
    name: 'Taylor Kim',
    size: 120,
    canEdit: true,
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    },
  },
};

export const RombShapes: Story = {
  args: {
    name: 'Alex Morgan',
    size: 200,
    canEdit: true,
    shapes: 'romb',
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    },
  },
};

export const WithNameAndEmail: Story = {
  args: {
    name: 'Anastasiia Didenko',
    email: 'Natya77dd@gmail.com',
    size: 200,
    withName: true,
    withEmail: true,
    canEdit: true,
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    },
  },
};

export const WithNameOnly: Story = {
  args: {
    name: 'Jane Doe',
    size: 120,
    withName: true,
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    },
  },
};
