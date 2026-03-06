import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { Button } from '../Button';
import type { PickerItem, PickerProps } from './types';
import { CELL_PADDING_VERTICAL } from './constants';
import { useFilteredItems } from './useFilteredItems';
import { PickerRow } from './PickerRow';
import { PickerHeader } from './PickerHeader';
import { SearchField } from './SearchField';
import {
  Container,
  TopOverlay,
  SearchContainer,
  EmptyContainer,
  EmptyText,
  Grabber,
} from './styles';

const SAVE_BUTTON_STYLE = {
  borderRadius: 12,
  minHeight: 50,
  paddingVertical: 0,
  marginHorizontal: 16,
  marginBottom: 16,
  alignSelf: 'stretch' as const,
};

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
  keyboardInset = 0,
}: PickerProps) {
  const [query, setQuery] = useState('');
  const hasHeader = title != null && onBack != null;
  const [topOverlayHeight, setTopOverlayHeight] = useState(0);
  const [listContentHeight, setListContentHeight] = useState(0);
  const { height: windowHeight } = useWindowDimensions();

  const filteredItems = useFilteredItems(items, query);

  const handleSelect = useCallback(
    (value: string) => onValueChange?.(value),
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

  const keyExtractor = useCallback((item: PickerItem) => item.value + '_' + Math.random().toString(36).substring(2, 15), []);

  /* ── Search field (shared between header overlay & list header) ── */

  const searchField = useMemo(() => {
    if (!searchable) return null;
    return (
      <SearchField
        value={query}
        onChangeText={setQuery}
        placeholder={searchPlaceholder}
      />
    );
  }, [searchable, searchPlaceholder, query]);

  const listHeader = useMemo(() => {
    if (!searchable || hasHeader || searchField == null) return null;
    return <SearchContainer>{searchField}</SearchContainer>;
  }, [searchable, hasHeader, searchField]);

  const listEmpty = useMemo(
    () => (
      <EmptyContainer>
        <EmptyText>No results</EmptyText>
      </EmptyContainer>
    ),
    [],
  );

  /* ── Top overlay layout tracking ─────────────────────────────── */

  const handleTopOverlayLayout = useCallback((event: LayoutChangeEvent) => {
    const measuredHeight = Math.round(event.nativeEvent.layout.height);
    setTopOverlayHeight((prev) => (prev === measuredHeight ? prev : measuredHeight));
  }, []);

  useEffect(() => {
    if (!hasHeader) setTopOverlayHeight(0);
  }, [hasHeader]);

  const listContentContainerStyle = useMemo(
    () => ({ paddingTop: hasHeader ? topOverlayHeight : 0 }),
    [hasHeader, topOverlayHeight],
  );

  /* ── fitContent sizing ───────────────────────────────────────── */

  const clampedKeyboardInset = useMemo(
    () => Math.max(0, Math.round(keyboardInset)),
    [keyboardInset],
  );

  const maxListHeight = useMemo(
    () =>
      Math.max(
        160,
        Math.round(windowHeight * 0.85) - (fitContent ? clampedKeyboardInset : 0),
      ),
    [windowHeight, fitContent, clampedKeyboardInset],
  );

  const handleListContentSizeChange = useCallback((_width: number, height: number) => {
    const next = Math.round(height);
    setListContentHeight((prev) => (prev === next ? prev : next));
  }, []);

  const listStyle = useMemo(() => {
    if (!fitContent) return { flex: 1 };
    if (listContentHeight > 0)
      return { height: Math.min(listContentHeight, maxListHeight), flexGrow: 0 };
    return { maxHeight: maxListHeight, flexGrow: 0 };
  }, [fitContent, listContentHeight, maxListHeight]);

  const scrollEnabled = !fitContent || listContentHeight > maxListHeight;

  const containerStyle = useMemo(
    () => [{ flex: fitContent ? 0 : 1 }, style],
    [fitContent, style],
  );

  /* ── Save button ─────────────────────────────────────────────── */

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

  /* ── Render ──────────────────────────────────────────────────── */

  return (
    <Container style={containerStyle} testID={testID} accessibilityRole="radiogroup">
      {hasHeader && (
        <TopOverlay onLayout={handleTopOverlayLayout} pointerEvents="box-none">
          {grabber && <Grabber />}
          <PickerHeader title={title!} onBack={onBack!} />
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
