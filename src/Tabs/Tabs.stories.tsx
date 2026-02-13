import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { Tabs, GroupTabIcon, ActivityTabIcon, AccountTabIcon } from './index';
import type { TabItem } from './types';

const PlaceholderScreen = ({ label }: { label: string }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
    <Text style={{ fontSize: 18 }}>{label}</Text>
  </View>
);

const tabs: TabItem[] = [
  {
    name: 'Groups',
    label: 'Group',
    component: () => <PlaceholderScreen label="Groups" />,
    icon: ({ color, size }) => <GroupTabIcon color={color} size={size} />,
  },
  {
    name: 'Activity',
    label: 'Activity',
    component: () => <PlaceholderScreen label="Activity" />,
    icon: ({ color, size }) => <ActivityTabIcon color={color} size={size} />,
  },
  {
    name: 'Account',
    label: 'Account',
    component: () => <PlaceholderScreen label="Account" />,
    icon: ({ color, size }) => <AccountTabIcon color={color} size={size} />,
  },
];

const meta: Meta<typeof Tabs> = {
  component: Tabs,
  title: 'Tabs',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <NavigationContainer>
        <div
          style={{
            height: '90vh',
            minHeight: 500,
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              flex: 1,
              height: '100%',
              minHeight: 0,
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                flex: 1,
                minHeight: 400,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
              }}
            >
              <Story />
            </div>
          </div>
        </div>
      </NavigationContainer>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  args: {
    tabs,
    initialTab: 'Groups',
  },
};

export const WithBadge: Story = {
  args: {
    tabs: [
      { ...tabs[0], badge: 3 },
      tabs[1],
      tabs[2],
    ],
    initialTab: 'Groups',
  },
};

export const CustomColors: Story = {
  args: {
    tabs,
    initialTab: 'Activity',
    activeTintColor: '#6366f1',
    inactiveTintColor: '#64748b',
  },
};
