import { useState } from 'react';
import { View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react';
import { ListCell } from './ListCell';
import { Badge } from '../Badge';

const meta: Meta<typeof ListCell> = {
  component: ListCell,
  title: 'ListCell',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ListCell>;

const SAMPLE_IMAGE = { uri: 'https://picsum.photos/id/237/88/88' };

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

/* ── Switch trailing ────────────────────────────────────────────────── */

export const SwitchWithTitle: Story = {
  args: {
    trailing: 'switch',
    value: false,
    title: 'Notifications',
    onValueChange: (v) => console.log('value', v),
  },
};

export const SwitchWithTitleAndSubtitle: Story = {
  args: {
    trailing: 'switch',
    value: true,
    title: 'Notifications',
    subtitle: 'About transactions, debt, new expenses',
    onValueChange: (v) => console.log('value', v),
  },
};

export const SwitchWithImage: Story = {
  args: {
    trailing: 'switch',
    value: true,
    title: 'Notifications',
    subtitle: 'About transactions, debt, new expenses',
    image: SAMPLE_IMAGE,
    onValueChange: (v) => console.log('value', v),
  },
};

export const SwitchWithImageNoSubtitle: Story = {
  args: {
    trailing: 'switch',
    value: true,
    title: 'Notifications',
    image: SAMPLE_IMAGE,
    onValueChange: (v) => console.log('value', v),
  },
};

export const SwitchCustomColors: Story = {
  args: {
    trailing: 'switch',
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

export const NavigationWithSubtitle: Story = {
  args: {
    trailing: 'navigation',
    title: 'Preferred Currency',
    subtitle: 'Used for conversions',
    detail: '£ · GBR',
    onPress: () => console.log('pressed'),
  },
};

export const NavigationWithImage: Story = {
  args: {
    trailing: 'navigation',
    title: 'Preferred Currency',
    subtitle: 'Used for conversions',
    detail: '£ · GBR',
    image: SAMPLE_IMAGE,
    onPress: () => console.log('pressed'),
  },
};

export const NavigationWithImageNoSubtitle: Story = {
  args: {
    trailing: 'navigation',
    title: 'Preferred Currency',
    detail: '£ · GBR',
    image: SAMPLE_IMAGE,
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

export const NavigationChevronOnlyWithImage: Story = {
  args: {
    trailing: 'navigation',
    title: 'Policies and terms',
    image: SAMPLE_IMAGE,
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

/* ── Text trailing (detail only, no chevron) ─────────────────────────── */

export const TextWithDetail: Story = {
  args: {
    trailing: 'text',
    title: 'Balance',
    detail: '$1,234.56',
    onPress: () => console.log('pressed'),
  },
};

export const TextWithSubtitle: Story = {
  args: {
    trailing: 'text',
    title: 'Balance',
    subtitle: 'Available funds',
    detail: '$1,234.56',
    onPress: () => console.log('pressed'),
  },
};

export const TextWithImage: Story = {
  args: {
    trailing: 'text',
    title: 'Balance',
    subtitle: 'Available funds',
    detail: '$1,234.56',
    image: SAMPLE_IMAGE,
    onPress: () => console.log('pressed'),
  },
};

export const TextWithImageNoSubtitle: Story = {
  args: {
    trailing: 'text',
    title: 'Balance',
    detail: '$1,234.56',
    image: SAMPLE_IMAGE,
    onPress: () => console.log('pressed'),
  },
};

/* ── Radio trailing ─────────────────────────────────────────────────── */

export const RadioUnselected: Story = {
  args: {
    trailing: 'radio',
    title: 'Option A',
    subtitle: 'Description for option A',
    selected: false,
    onPress: () => console.log('pressed'),
  },
};

export const RadioSelected: Story = {
  args: {
    trailing: 'radio',
    title: 'Option B',
    subtitle: 'Description for option B',
    selected: true,
    onPress: () => console.log('pressed'),
  },
};

export const RadioInteractive: Story = {
  render: function RadioInteractiveStory() {
    const [value, setValue] = useState('a');
    return (
      <View>
        <ListCell
          trailing="radio"
          title="Option A"
          subtitle="First option"
          selected={value === 'a'}
          onPress={() => setValue('a')}
        />
        <ListCell
          trailing="radio"
          title="Option B"
          subtitle="Second option"
          selected={value === 'b'}
          onPress={() => setValue('b')}
        />
        <ListCell
          trailing="radio"
          title="Option C"
          subtitle="Third option"
          selected={value === 'c'}
          onPress={() => setValue('c')}
        />
      </View>
    );
  },
};

/* ── Checkbox trailing ──────────────────────────────────────────────── */

export const CheckboxUnchecked: Story = {
  args: {
    trailing: 'checkbox',
    title: 'Accept terms',
    subtitle: 'You agree to our privacy policy',
    selected: false,
    onPress: () => console.log('pressed'),
  },
};

export const CheckboxChecked: Story = {
  args: {
    trailing: 'checkbox',
    title: 'Accept terms',
    subtitle: 'You agree to our privacy policy',
    selected: true,
    onPress: () => console.log('pressed'),
  },
};

export const CheckboxInteractive: Story = {
  render: function CheckboxInteractiveStory() {
    const [checks, setChecks] = useState({ a: true, b: false, c: false });
    const toggle = (key: keyof typeof checks) =>
      setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
    return (
      <View>
        <ListCell
          trailing="checkbox"
          title="Email notifications"
          subtitle="Receive email updates"
          selected={checks.a}
          onPress={() => toggle('a')}
        />
        <ListCell
          trailing="checkbox"
          title="Push notifications"
          subtitle="Receive push alerts"
          selected={checks.b}
          onPress={() => toggle('b')}
        />
        <ListCell
          trailing="checkbox"
          title="SMS notifications"
          subtitle="Receive text messages"
          selected={checks.c}
          onPress={() => toggle('c')}
        />
      </View>
    );
  },
};

/* ── Badge as subtitle ──────────────────────────────────────────────── */

export const NavigationWithBadgeSubtitle: Story = {
  args: {
    trailing: 'navigation',
    title: 'Subscription',
    subtitle: <Badge>Premium</Badge>,
    detail: 'Detail',
    image: SAMPLE_IMAGE,
    onPress: () => console.log('pressed'),
  },
};

/* ── Selector trailing (opens Picker modal) ─────────────────────────── */

const CURRENCY_ITEMS = [
  { label: 'USD · $', subtitle: 'US · Dollar', value: 'USD' },
  { label: 'EUR · €', subtitle: 'Euro', value: 'EUR' },
  { label: 'GBP · £', subtitle: 'UK · British Pound', value: 'GBP' },
  { label: 'JPY · ¥', subtitle: 'Japan · Yen', value: 'JPY' },
  { label: 'CHF · ₣', subtitle: 'Switzerland · Swiss Franc', value: 'CHF' },
];

export const SelectorWithItems: Story = {
  render: function SelectorWithItemsStory() {
    const [selected, setSelected] = useState('EUR');
    return (
      <ListCell
        trailing="selector"
        title="Preferred Currency"
        items={CURRENCY_ITEMS}
        selectedValue={selected}
        onSelectValue={setSelected}
        pickerTitle="Preferred Currency"
      />
    );
  },
};
