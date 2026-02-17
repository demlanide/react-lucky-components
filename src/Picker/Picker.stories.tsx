import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Picker } from './Picker';
import type { PickerProps } from './types';

const meta: Meta<typeof Picker> = {
  component: Picker,
  title: 'Picker',
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 408, height: 600 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Picker>;

/* ── Currency items matching Figma design ─────────────────────────── */

const CURRENCY_ITEMS = [
  { label: 'USD · $', subtitle: 'US · Dollar', value: 'USD', country: ['United States', 'US', 'USA'] },
  { label: 'EUR · €', subtitle: 'Euro', value: 'EUR', country: ['Germany', 'France', 'Italy', 'Spain', 'Portugal', 'Greece'] },
  { label: 'GBP · £', subtitle: 'UK · British Pound', value: 'GBP', country: ['United Kingdom', 'UK'] },
  { label: 'JPY · ¥', subtitle: 'Japan · Yen', value: 'JPY', country: ['Japan'] },
  { label: 'CHF · ₣', subtitle: 'Switzerland · Swiss Franc', value: 'CHF', country: ['Switzerland'] },
  { label: 'AUD · $', subtitle: 'Australia · Dollar', value: 'AUD', country: ['Australia'] },
  { label: 'CAD · $', subtitle: 'Canada · Dollar', value: 'CAD', country: ['Canada'] },
  { label: 'CNY · ¥', subtitle: 'China · Yuan', value: 'CNY', country: ['China'] },
];

/* ── Default (with search, EUR selected) ──────────────────────────── */

function ControlledPicker(props: PickerProps) {
  const [selected, setSelected] = useState(props.selectedValue);
  return (
    <Picker {...props} selectedValue={selected} onValueChange={setSelected} />
  );
}

export const Default: Story = {
  render: () => (
    <ControlledPicker
      items={CURRENCY_ITEMS}
      selectedValue="EUR"
      searchPlaceholder="Search by country or currency"
    />
  ),
};

/* ── With header and Save button (modal-style) ─────────────────────── */

export const WithHeaderAndSave: Story = {
  render: () => {
    const [selected, setSelected] = useState('EUR');
    return (
      <ControlledPicker
        items={CURRENCY_ITEMS}
        selectedValue={selected}
        onValueChange={setSelected}
        title="Preferred Currency"
        onBack={() => console.log('Back pressed')}
        onSave={(v) => console.log('Save pressed:', v)}
        searchPlaceholder="Search by country or currency"
      />
    );
  },
};

/* ── Without search ───────────────────────────────────────────────── */

export const WithoutSearch: Story = {
  render: () => (
    <ControlledPicker
      items={CURRENCY_ITEMS}
      selectedValue="USD"
      searchable={false}
    />
  ),
};

/* ── No selection ─────────────────────────────────────────────────── */

export const NoSelection: Story = {
  args: {
    items: CURRENCY_ITEMS,
    searchPlaceholder: 'Search by country or currency',
  },
};

/* ── Simple items (no subtitles) ──────────────────────────────────── */

export const SimpleItems: Story = {
  render: () => (
    <ControlledPicker
      items={[
        { label: 'English', value: 'en' },
        { label: 'Русский', value: 'ru' },
        { label: 'Deutsch', value: 'de' },
        { label: 'Français', value: 'fr' },
        { label: '日本語', value: 'ja' },
      ]}
      selectedValue="en"
      searchPlaceholder="Search language"
    />
  ),
};
