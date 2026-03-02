import { Text, View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react';
import { DimmedScrollView } from './DimmedScrollView';

const meta: Meta<typeof DimmedScrollView> = {
  title: 'DimmedScrollView',
  component: DimmedScrollView,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <View style={{ height: 520, width: 360, backgroundColor: '#F2F3F5', padding: 16 }}>
        <Story />
      </View>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof DimmedScrollView>;

function Rows() {
  return (
    <View style={{ gap: 10, paddingVertical: 12 }}>
      {Array.from({ length: 20 }).map((_, index) => (
        <View
          key={`row-${index}`}
          style={{
            height: 56,
            borderRadius: 14,
            backgroundColor: '#FFFFFF',
            justifyContent: 'center',
            paddingHorizontal: 14,
          }}
        >
          <Text style={{ color: '#2C2C2C', fontSize: 16 }}>Row {index + 1}</Text>
        </View>
      ))}
    </View>
  );
}

export const Default: Story = {
  render: () => (
    <DimmedScrollView
      style={{ backgroundColor: '#F2F3F5' }}
      contentContainerStyle={{ paddingHorizontal: 6 }}
    >
      <Rows />
    </DimmedScrollView>
  ),
};

export const StrongerDim: Story = {
  render: () => (
    <DimmedScrollView
      style={{ backgroundColor: '#F2F3F5' }}
      contentContainerStyle={{ paddingHorizontal: 6 }}
      topDimHeight={44}
      bottomDimHeight={44}
      topDimOpacity={0.2}
      bottomDimOpacity={0.2}
    >
      <Rows />
    </DimmedScrollView>
  ),
};
