import { Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { SearchIcon } from './icons';
import {
  SearchGlassShell,
  SearchBlurLayer,
  SearchGlassOverlay,
  SearchGlassEdge,
  SearchGlassHighlight,
  SearchFieldRow,
  SearchInput,
} from './styles';

interface SearchFieldProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchField({
  value,
  onChangeText,
  placeholder = 'Search',
}: SearchFieldProps) {
  return (
    <SearchGlassShell>
      <SearchBlurLayer pointerEvents="none">
        <BlurView
          intensity={20}
          tint={Platform.OS === 'ios' ? 'systemChromeMaterialLight' : 'light'}
          style={{ flex: 1 }}
        />
      </SearchBlurLayer>
      <SearchGlassOverlay pointerEvents="none" />
      <SearchGlassEdge pointerEvents="none" />
      <SearchGlassHighlight pointerEvents="none" />
      <SearchFieldRow>
        <SearchIcon />
        <SearchInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
      </SearchFieldRow>
    </SearchGlassShell>
  );
}
