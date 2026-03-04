import { useState, type ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { PickerItem } from '../Picker';
import { BigInput } from './BigInput';

const meta: Meta<typeof BigInput> = {
  component: BigInput,
  title: 'BigInput',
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

type Story = StoryObj<typeof BigInput>;

const CURRENCY_ITEMS: PickerItem[] = [
  { label: '¥', value: '¥', subtitle: 'Japanese Yen' },
  { label: '$', value: '$', subtitle: 'US Dollar' },
  { label: '€', value: '€', subtitle: 'Euro' },
];

function ControlledBigInput(args: ComponentProps<typeof BigInput>) {
  const [value, setValue] = useState(args.value ?? '135');
  const [detail, setDetail] = useState(args.detail ?? '¥');

  return (
    <BigInput
      {...args}
      value={value}
      detail={detail}
      onChangeText={setValue}
      onDetailChange={setDetail}
    />
  );
}

export const Default: Story = {
  render: () => (
    <ControlledBigInput
      title="Enter amount"
      isNumeral
      detail="¥"
      detailChangeList={CURRENCY_ITEMS}
    />
  ),
};

export const WithoutDetailList: Story = {
  render: () => (
    <ControlledBigInput
      title="Enter amount"
      detail="¥"
      detailChangeList={[]}
    />
  ),
};
