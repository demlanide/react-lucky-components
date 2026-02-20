import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DatePicker } from './DatePicker';
import type { DatePickerValue, DateRangeValue } from './types';

const meta: Meta<typeof DatePicker> = {
  component: DatePicker,
  title: 'DatePicker',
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

type Story = StoryObj<typeof DatePicker>;

/* ── Single — default ────────────────────────────────────────────── */

export const SingleDefault: Story = {
  render: () => {
    const [value, setValue] = useState<DatePickerValue | undefined>();
    return (
      <DatePicker
        mode="single"
        value={value}
        onChange={setValue}
        placeholder="Date"
      />
    );
  },
};

/* ── Range — default ─────────────────────────────────────────────── */

export const RangeDefault: Story = {
  render: () => {
    const [value, setValue] = useState<DatePickerValue | undefined>();
    return (
      <DatePicker
        mode="range"
        value={value}
        onChange={setValue}
        placeholder="Date"
      />
    );
  },
};

/* ── With min/max blocking ───────────────────────────────────────── */

export const WithMinMax: Story = {
  render: () => {
    const [value, setValue] = useState<DatePickerValue | undefined>();
    return (
      <DatePicker
        mode="single"
        value={value}
        onChange={setValue}
        placeholder="Date"
        helperText="Only Feb 10–28, 2026 selectable"
        minDate="2026-02-10"
        maxDate="2026-02-28"
      />
    );
  },
};

/* ── Range with min/max ──────────────────────────────────────────── */

export const RangeWithMinMax: Story = {
  render: () => {
    const [value, setValue] = useState<DatePickerValue | undefined>();
    return (
      <DatePicker
        mode="range"
        value={value}
        onChange={setValue}
        placeholder="Trip dates"
        minDate="2026-03-01"
        maxDate="2026-03-31"
        helperText="March 2026 only"
      />
    );
  },
};

/* ── Error / Required ────────────────────────────────────────────── */

export const ErrorRequired: Story = {
  render: () => {
    const [value, setValue] = useState<DatePickerValue | undefined>();
    return (
      <DatePicker
        mode="single"
        value={value}
        onChange={setValue}
        placeholder="Date"
        required
        errorText="Please select a date"
      />
    );
  },
};

/* ── Disabled ────────────────────────────────────────────────────── */

export const Disabled: Story = {
  args: {
    mode: 'single',
    value: '2026-02-19',
    placeholder: 'Date',
    disabled: true,
  },
};

/* ── Pre-filled range ────────────────────────────────────────────── */

export const PrefilledRange: Story = {
  render: () => {
    const [value, setValue] = useState<DatePickerValue>({
      startDate: '2026-02-12',
      endDate: '2026-02-16',
    });
    return (
      <DatePicker
        mode="range"
        value={value}
        onChange={setValue}
        placeholder="Date"
      />
    );
  },
};
