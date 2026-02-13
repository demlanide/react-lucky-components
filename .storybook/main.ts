import path from 'path';
import { fileURLToPath } from 'url';

import type { StorybookConfig } from '@storybook/react-native-web-vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const config: StorybookConfig = {
  framework: {
    name: '@storybook/react-native-web-vite',
    options: {
      pluginReactOptions: {
        babel: {
          plugins: [
            '@babel/plugin-proposal-export-namespace-from',
            'react-native-reanimated/plugin',
          ],
        },
      },
    },
  },
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  viteFinal: async (config) => {
    // Alias expo-blur to web stub for Storybook
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      'expo-blur': path.resolve(__dirname, '../src/__mocks__/expo-blur.web.tsx'),
    };
    return config;
  },
};

export default config;
