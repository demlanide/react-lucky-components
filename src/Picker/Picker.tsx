import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../Button';
import type { PickerItem, PickerProps } from './types';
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

const SEARCH_LIST_HEADER_STYLE = {
  paddingTop: 16,
  paddingBottom: 16,
};

const SEARCH_OVERLAY_STYLE = {
  paddingTop: 12,
  paddingBottom: 16,
};

const MIN_PICKER_HEIGHT = 240;
const MIN_LIST_HEIGHT = 160;
const SAVE_BUTTON_MIN_HEIGHT = 52;
const SAVE_BUTTON_MARGIN_BOTTOM = 16;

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
  maxHeight,
}: PickerProps) {
  const [query, setQuery] = useState('');
  const hasHeader = title != null && onBack != null;
  const [topOverlayHeight, setTopOverlayHeight] = useState(0);
  const [listContentHeight, setListContentHeight] = useState(0);
  const { height: windowHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();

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

  const keyExtractor = useCallback((item: PickerItem) => item.value, []);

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
    return <SearchContainer style={SEARCH_LIST_HEADER_STYLE}>{searchField}</SearchContainer>;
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

  const maxPickerHeight = useMemo(
    () => Math.max(MIN_PICKER_HEIGHT, Math.round(maxHeight ?? windowHeight * 0.85)),
    [maxHeight, windowHeight],
  );
  const shouldCapPickerHeight = fitContent || maxHeight != null;

  const saveButtonHeight = useMemo(
    () =>
      onSave == null
        ? 0
        : SAVE_BUTTON_MIN_HEIGHT + SAVE_BUTTON_MARGIN_BOTTOM + insets.bottom,
    [insets.bottom, onSave],
  );

  const maxListHeight = useMemo(
    () =>
      Math.max(
        MIN_LIST_HEIGHT,
        maxPickerHeight -
          (fitContent ? clampedKeyboardInset : 0) -
          saveButtonHeight,
      ),
    [maxPickerHeight, fitContent, clampedKeyboardInset, saveButtonHeight],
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
    () => [
      {
        flex: fitContent ? 0 : 1,
        ...(shouldCapPickerHeight ? { maxHeight: maxPickerHeight } : null),
      },
      style,
    ],
    [fitContent, maxPickerHeight, shouldCapPickerHeight, style],
  );

  /* ── Save button ─────────────────────────────────────────────── */

  const saveButton = useMemo(() => {
    if (onSave == null) return null;
    const handleSave = () => onSave(selectedValue ?? '');
    const saveButtonStyle = {
      borderRadius: 12,
      minHeight: SAVE_BUTTON_MIN_HEIGHT,
      paddingVertical: 0,
      marginHorizontal: 16,
      marginBottom: insets.bottom + SAVE_BUTTON_MARGIN_BOTTOM,
      alignSelf: 'stretch' as const,
    };
    return (
      <Button
        onPress={handleSave}
        variant="primary"
        accessibilityLabel="Save"
        accessibilityRole="button"
        testID="picker-save-button"
        style={saveButtonStyle}
      >
        Save
      </Button>
    );
  }, [insets.bottom, onSave, selectedValue]);

  /* ── Render ──────────────────────────────────────────────────── */

  return (
    <Container style={containerStyle} testID={testID} accessibilityRole="radiogroup">
      {hasHeader && (
        <TopOverlay onLayout={handleTopOverlayLayout} pointerEvents="box-none">
          {grabber && <Grabber />}
          <PickerHeader title={title!} onBack={onBack!} />
          {searchField != null && (
            <SearchContainer style={SEARCH_OVERLAY_STYLE}>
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
        onContentSizeChange={fitContent ? handleListContentSizeChange : undefined}
        scrollEnabled={scrollEnabled}
        style={listStyle}
      />
      {saveButton}
    </Container>
  );
}
