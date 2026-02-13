/**
 * Web stub for expo-blur (BlurView not available in browser).
 * Used by Storybook and any web build. Native builds use real expo-blur.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';

export const BlurView: React.FC<{
  intensity?: number;
  tint?: 'light' | 'dark' | 'default';
  style?: unknown;
}> = ({ style }) => (
  <View
    style={[StyleSheet.absoluteFill, styles.fallback, style as object]}
  />
);

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
});
