import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Platform, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { BlurView } from 'expo-blur';
import Svg, { Circle, Path } from 'react-native-svg';
import { Button } from '../Button';
import type { PickerItem, PickerProps } from './types';
import {
  CELL_PADDING_VERTICAL,
  HEADER_CHEVRON_COLOR,
  SEARCH_ICON_COLOR,
} from './constants';
import {
  Container,
  TopOverlay,
  HeaderRow,
  HeaderBackPressable,
  HeaderTitle,
  SearchContainer,
  SearchGlassShell,
  SearchBlurLayer,
  SearchGlassOverlay,
  SearchGlassEdge,
  SearchGlassHighlight,
  SearchFieldRow,
  SearchInput,
  CellPressable,
  Leading,
  TitleGroup,
  TitleText,
  SubtitleText,
  RadioOuter,
  RadioCircle,
  EmptyContainer,
  EmptyText,
  EmptyView,
  Grabber,
} from './styles';

/* ── Back chevron (left-pointing) ─────────────────────────────────── */

function BackChevron() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 18L9 12L15 6"
        stroke={HEADER_CHEVRON_COLOR}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/* ── Search icon (magnifying glass) ───────────────────────────────── */

function SearchIcon() {
  return (
    <Svg width={17} height={17} viewBox="0 0 17 17" fill="none">
      <Circle
        cx={7.5}
        cy={7.5}
        r={5.75}
        stroke={SEARCH_ICON_COLOR}
        strokeWidth={1.5}
      />
      <Path
        d="M11.5 11.5L15 15"
        stroke={SEARCH_ICON_COLOR}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/* ── Single row ───────────────────────────────────────────────────── */

interface PickerRowProps {
  item: PickerItem;
  selected: boolean;
  onPress: (value: string) => void;
}

function PickerRow({ item, selected, onPress }: PickerRowProps) {
  const handlePress = useCallback(() => {
    onPress(item.value);
  }, [item.value, onPress]);

  return (
    <CellPressable
      onPress={handlePress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
    >
      <Leading>
        <TitleGroup>
          <TitleText numberOfLines={1}>{item.label}</TitleText>
          {item.subtitle != null && (
            <SubtitleText numberOfLines={1}>{item.subtitle}</SubtitleText>
          )}
        </TitleGroup>
      </Leading>
      <RadioOuter $selected={selected}>
        <RadioCircle $selected={selected} />
      </RadioOuter>
    </CellPressable>
  );
}

const SAVE_BUTTON_STYLE = {
  borderRadius: 12,
  minHeight: 50,
  paddingVertical: 0,
  marginHorizontal: 16,
  marginBottom: 16,
  alignSelf: 'stretch' as const,
};

/* ── Main component ───────────────────────────────────────────────── */

export function Picker({
  items,
  selectedValue,
  onValueChange,
  searchable = true,
  searchPlaceholder = 'Search',
  title,
  onBack,
  onSave,
  style,
  testID,
  grabber = false,
  fitContent = false,
}: PickerProps) {
  const [query, setQuery] = useState('');
  const hasHeader = title != null && onBack != null;
  const [topOverlayHeight, setTopOverlayHeight] = useState(0);
  const [listContentHeight, setListContentHeight] = useState(0);
  const { height: windowHeight } = useWindowDimensions();

  const filteredItems = useMemo(() => {
    if (!query) return items;
    const lowerQuery = query.toLowerCase();
    return items.filter((item) => {
      return Object.keys(item).some((key) => {
        const value = item[key as keyof PickerItem];
        if (typeof value === 'string') {
          return value.toLowerCase().includes(lowerQuery);
        }
        if (Array.isArray(value)) {
          return value.some((v: unknown) => {
            if (typeof v === 'string') {
              return v.toLowerCase().includes(lowerQuery);
            }
            return false;
          });
        }
        return false;
      });
    });
  }, [items, query]);

  const handleSelect = useCallback(
    (value: string) => {
      onValueChange?.(value);
    },
    [onValueChange],
  );

  const renderItem = useCallback(
    ({ item }: { item: PickerItem }) => (
      <PickerRow
        item={item}
        selected={item.value === selectedValue}
        onPress={handleSelect}
      />
    ),
    [selectedValue, handleSelect],
  );

  const keyExtractor = useCallback((item: PickerItem) => item.value, []);

  const searchField = useMemo(() => {
    if (!searchable) return null;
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
            value={query}
            onChangeText={setQuery}
            placeholder={searchPlaceholder}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
        </SearchFieldRow>
      </SearchGlassShell>
    );
  }, [searchable, searchPlaceholder, query]);

  const listHeader = useMemo(() => {
    if (!searchable || hasHeader || searchField == null) return null;
    return (
      <SearchContainer>
        {searchField}
      </SearchContainer>
    );
  }, [searchable, hasHeader, searchField]);

  const listEmpty = useMemo(
    () => (
      <EmptyContainer>
        <EmptyText>No results</EmptyText>
      </EmptyContainer>
    ),
    [],
  );

  const header = useMemo(() => {
    if (!hasHeader) return null;
    return (
      <HeaderRow>
        <HeaderBackPressable
          onPress={onBack}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <BackChevron />
        </HeaderBackPressable>
        <HeaderTitle>{title}</HeaderTitle>
        <EmptyView />
      </HeaderRow>
    );
  }, [hasHeader, title, onBack]);

  const handleTopOverlayLayout = useCallback((event: LayoutChangeEvent) => {
    const measuredHeight = Math.round(event.nativeEvent.layout.height);
    setTopOverlayHeight((prevHeight) =>
      prevHeight === measuredHeight ? prevHeight : measuredHeight,
    );
  }, []);

  useEffect(() => {
    if (!hasHeader) {
      setTopOverlayHeight(0);
    }
  }, [hasHeader]);

  const listContentContainerStyle = useMemo(
    () => ({
      paddingTop: hasHeader ? topOverlayHeight : 0,
    }),
    [hasHeader, topOverlayHeight],
  );

  const maxListHeight = useMemo(() => {
    return Math.max(160, Math.round(windowHeight * 0.55));
  }, [windowHeight]);

  const handleListContentSizeChange = useCallback((_width: number, height: number) => {
    const nextHeight = Math.round(height);
    setListContentHeight((prevHeight) =>
      prevHeight === nextHeight ? prevHeight : nextHeight,
    );
  }, []);

  const listStyle = useMemo(() => {
    if (!fitContent) return { flex: 1 };

    if (listContentHeight > 0) {
      return { height: Math.min(listContentHeight, maxListHeight) };
    }

    return { maxHeight: maxListHeight };
  }, [fitContent, listContentHeight, maxListHeight]);

  const scrollEnabled = !fitContent || listContentHeight > maxListHeight;

  const containerStyle = useMemo(
    () => [
      fitContent ? { flex: 0 } : { flex: 1 },
      style,
    ],
    [fitContent, style],
  );

  const saveButton = useMemo(() => {
    if (onSave == null) return null;
    const handleSave = () => onSave(selectedValue ?? '');
    return (
      <Button
        onPress={handleSave}
        variant="primary"
        accessibilityLabel="Save"
        accessibilityRole="button"
        testID="picker-save-button"
        style={SAVE_BUTTON_STYLE}
      >
        Save
      </Button>
    );
  }, [onSave, selectedValue]);

  return (
    <Container style={containerStyle} testID={testID} accessibilityRole="radiogroup">
      {hasHeader && (
        <TopOverlay onLayout={handleTopOverlayLayout} pointerEvents="box-none">
          {grabber && <Grabber />}
          {header}
          {searchField != null && (
            <SearchContainer style={{ paddingTop: CELL_PADDING_VERTICAL }}>
              {searchField}
            </SearchContainer>
          )}
        </TopOverlay>
      )}
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={listEmpty}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={listContentContainerStyle}
        onContentSizeChange={handleListContentSizeChange}
        scrollEnabled={scrollEnabled}
        style={listStyle}
      />
      {saveButton}
    </Container>
  );
}
