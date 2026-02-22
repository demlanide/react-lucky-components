import { useMemo } from 'react';
import type { PickerItem } from './types';

export function useFilteredItems(items: PickerItem[], query: string) {
  return useMemo(() => {
    if (!query) return items;
    const lowerQuery = query.toLowerCase();
    return items.filter((item) =>
      Object.keys(item).some((key) => {
        const value = item[key as keyof PickerItem];
        if (typeof value === 'string') {
          return value.toLowerCase().includes(lowerQuery);
        }
        if (Array.isArray(value)) {
          return value.some(
            (v: unknown) => typeof v === 'string' && v.toLowerCase().includes(lowerQuery),
          );
        }
        return false;
      }),
    );
  }, [items, query]);
}
