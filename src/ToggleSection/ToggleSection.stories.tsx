import { useState } from 'react';
import { Text, View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react';
import { ToggleSection } from './ToggleSection';

const meta: Meta<typeof ToggleSection> = {
  component: ToggleSection,
  title: 'ToggleSection',
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <View style={{ padding: 16, backgroundColor: '#F2F3F5', flex: 1 }}>
        <Story />
      </View>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof ToggleSection>;

function SampleContent({ label }: { label?: string }) {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 12, color: '#738295', lineHeight: 16 }}>
        Frequency of reminders
      </Text>
      <Text
        style={{
          fontSize: 16,
          color: '#2C2C2C',
          lineHeight: 20,
          letterSpacing: -0.32,
          fontWeight: '500',
          marginTop: 2,
        }}
      >
        {label ?? 'Every day'}
      </Text>
    </View>
  );
}

/* ── Default (visibleWhen="on") ─────────────────────────────────────── */

export const Default: Story = {
  render: function DefaultStory() {
    const [on, setOn] = useState(true);
    return (
      <ToggleSection
        title="Your balance"
        value={on}
        onValueChange={setOn}
      >
        <SampleContent />
      </ToggleSection>
    );
  },
};

/* ── With subtitle ──────────────────────────────────────────────────── */

export const WithSubtitle: Story = {
  render: function WithSubtitleStory() {
    const [on, setOn] = useState(true);
    return (
      <ToggleSection
        title="Notifications"
        subtitle="About transactions, debt, new expenses"
        value={on}
        onValueChange={setOn}
      >
        <SampleContent label="Push & Email" />
      </ToggleSection>
    );
  },
};

/* ── Inverse (visibleWhen="off") ────────────────────────────────────── */

export const Inverse: Story = {
  render: function InverseStory() {
    const [on, setOn] = useState(false);
    return (
      <ToggleSection
        title="Manual mode"
        value={on}
        onValueChange={setOn}
        visibleWhen="off"
      >
        <SampleContent label="Automatic schedule active" />
      </ToggleSection>
    );
  },
};

/* ── Disabled (switch ON) ───────────────────────────────────────────── */

export const DisabledOn: Story = {
  render: function DisabledOnStory() {
    return (
      <ToggleSection
        title="Your balance"
        value={true}
        onValueChange={() => {}}
        disabled
      >
        <SampleContent />
      </ToggleSection>
    );
  },
};

/* ── Disabled (switch OFF) ──────────────────────────────────────────── */

export const DisabledOff: Story = {
  render: function DisabledOffStory() {
    return (
      <ToggleSection
        title="Your balance"
        value={false}
        onValueChange={() => {}}
        disabled
      >
        <SampleContent />
      </ToggleSection>
    );
  },
};
