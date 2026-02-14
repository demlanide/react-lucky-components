import type { Meta, StoryObj } from '@storybook/react';
import { ListCell } from './ListCell';

const meta: Meta<typeof ListCell> = {
  component: ListCell,
  title: 'ListCell',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ListCell>;

/* ── Standalone toggle (no title) ───────────────────────────────────── */

export const ToggleOff: Story = {
  args: {
    value: false,
    onValueChange: (v) => console.log('value', v),
  },
};

export const ToggleOn: Story = {
  args: {
    value: true,
    onValueChange: (v) => console.log('value', v),
  },
};

export const ToggleDisabled: Story = {
  args: {
    value: false,
    disabled: true,
  },
};

export const ToggleDisabledOn: Story = {
  args: {
    value: true,
    disabled: true,
  },
};

/* ── Switch trailing (list cell with toggle) ───────────────────────── */

export const SwitchWithTitle: Story = {
  args: {
    value: false,
    title: 'Notifications',
    onValueChange: (v) => console.log('value', v),
  },
};

export const SwitchWithTitleAndSubtitle: Story = {
  args: {
    value: true,
    title: 'Notifications',
    subtitle: 'About transactions, debt, new expenses',
    onValueChange: (v) => console.log('value', v),
  },
};

export const SwitchCustomColors: Story = {
  args: {
    value: true,
    title: 'Dark mode',
    subtitle: 'Use system or manual setting',
    activeTrackColor: '#6366f1',
    inactiveTrackColor: '#e2e8f0',
    thumbColor: '#fff',
    onValueChange: (v) => console.log('value', v),
  },
};

/* ── Navigation trailing (detail + chevron) ─────────────────────────── */

export const NavigationWithDetail: Story = {
  args: {
    trailing: 'navigation',
    title: 'Preferred Currency',
    detail: '£ · GBR',
    onPress: () => console.log('pressed'),
  },
};

export const NavigationWithShortDetail: Story = {
  args: {
    trailing: 'navigation',
    title: 'Language',
    detail: 'Eng',
    onPress: () => console.log('pressed'),
  },
};

/* ── Navigation trailing (chevron only) ─────────────────────────────── */

export const NavigationChevronOnly: Story = {
  args: {
    trailing: 'navigation',
    title: 'Policies and terms',
    onPress: () => console.log('pressed'),
  },
};

export const NavigationDisabled: Story = {
  args: {
    trailing: 'navigation',
    title: 'Account management',
    disabled: true,
    onPress: () => console.log('pressed'),
  },
};
