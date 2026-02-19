import type { Preview } from '@storybook/react';
import type { ReactNode } from 'react';
import { useFonts } from 'expo-font';
import { fontMap } from '../src/fonts';

type FontLoaderProps = {
  children: ReactNode;
};

function FontLoader({ children }: FontLoaderProps) {
  const [fontsLoaded] = useFonts(fontMap);

  if (!fontsLoaded) {
    return null;
  }

  return <>{children}</>;
}

const preview: Preview = {
  decorators: [
    (Story) => (
      <FontLoader>
        <Story />
      </FontLoader>
    ),
  ],
};

export default preview;
