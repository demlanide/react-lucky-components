import { useState, type ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  component: Input,
  title: 'Input',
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

type Story = StoryObj<typeof Input>;

function ControlledInput(args: ComponentProps<typeof Input>) {
  const [value, setValue] = useState(args.value ?? '');
  return <Input {...args} value={value} onChangeText={setValue} />;
}

export const Default: Story = {
  render: () => (
    <ControlledInput
      placeholder="Type something"
    />
  ),
};

export const WithHelper: Story = {
  render: () => (
    <ControlledInput
      helperText="Use a short and clear name."
      placeholder="Weekend trip"
    />
  ),
};

export const ErrorState: Story = {
  render: () => (
    <ControlledInput
      value="not-an-email"
      errorText="Please enter a valid email address."
      keyboardType="email-address"
      autoCapitalize="none"
      placeholder="name@example.com"
    />
  ),
};

export const Disabled: Story = {
  args: {
    value: 'USD',
    editable: false,
    placeholder: 'Currency',
  },
};

/** Floating placeholder stays on top when filled; red asterisk when required */
export const FloatingPlaceholderRequired: Story = {
  render: () => (
    <ControlledInput
      placeholder="Write the name group or country "
      required
      helperText="Floating placeholder with red asterisk"
    />
  ),
};

export const FilledWithFloatingPlaceholder: Story = {
  render: () => (
    <ControlledInput
      placeholder="Write the name group or country "
      required
      value="China"
    />
  ),
};

/** All Figma variations in one view — compare with DS node 120-4768 */
export const AllVariations: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 360 }}>
      <ControlledInput placeholder="Placeholder" />
      <ControlledInput placeholder="Required " required />
      <ControlledInput value="China" placeholder="Write the name group or country " required />
      <ControlledInput helperText="Helper text" placeholder="With helper" />
      <ControlledInput value="invalid" errorText="Error message" placeholder="Error state" />
      <Input value="Disabled value" editable={false} placeholder="Disabled" />
    </div>
  ),
};
