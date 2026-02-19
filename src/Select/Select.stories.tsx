import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const COUNTRIES = [
  { label: 'China', value: 'CN', country: ['China'] },
  { label: 'Argentina', value: 'AR', country: ['Argentina'] },
  { label: 'Australia', value: 'AU', country: ['Australia'] },
  { label: 'Austria', value: 'AT', country: ['Austria'] },
  { label: 'Belgium', value: 'BE', country: ['Belgium'] },
  { label: 'Brazil', value: 'BR', country: ['Brazil'] },
  { label: 'Canada', value: 'CA', country: ['Canada'] },
  { label: 'Denmark', value: 'DK', country: ['Denmark'] },
  { label: 'Egypt', value: 'EG', country: ['Egypt'] },
];

const CURRENCIES = [
  { label: 'CNY · ¥', subtitle: 'Chinese Yuan', value: 'CNY', country: ['China'] },
  { label: 'USD · $', subtitle: 'US Dollar', value: 'USD', country: ['United States'] },
  { label: 'EUR · €', subtitle: 'Euro', value: 'EUR', country: ['Germany', 'France'] },
  { label: 'GBP · £', subtitle: 'British Pound', value: 'GBP', country: ['United Kingdom'] },
  { label: 'JPY · ¥', subtitle: 'Japanese Yen', value: 'JPY', country: ['Japan'] },
  { label: 'AUD · $', subtitle: 'Australian Dollar', value: 'AUD', country: ['Australia'] },
];

const meta: Meta<typeof Select> = {
  component: Select,
  title: 'Select',
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 360, padding: 16 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Select>;

export const CountrySelect: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>('CN');
    return (
      <Select
        items={COUNTRIES}
        selectedValue={value}
        onValueChange={setValue}
        placeholder="Country"
        sheetTitle="Country"
        searchPlaceholder="Search by country or currency"
      />
    );
  },
};

export const CurrencySelect: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>('CNY');
    return (
      <Select
        items={CURRENCIES}
        selectedValue={value}
        onValueChange={setValue}
        placeholder="Currency"
        sheetTitle="Currency"
        searchPlaceholder="Search by country or currency"
      />
    );
  },
};

export const EmptySelect: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>();
    return (
      <Select
        items={COUNTRIES}
        selectedValue={value}
        onValueChange={setValue}
        placeholder="Write the name group or country "
        required
        sheetTitle="Country"
        searchPlaceholder="Search by country or currency"
      />
    );
  },
};

export const WithError: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>();
    return (
      <Select
        items={COUNTRIES}
        selectedValue={value}
        onValueChange={setValue}
        placeholder="Country"
        required
        errorText="Please select a country"
        sheetTitle="Country"
      />
    );
  },
};

export const Disabled: Story = {
  render: () => (
    <Select
      items={CURRENCIES}
      selectedValue="CNY"
      placeholder="Currency"
      disabled
    />
  ),
};
