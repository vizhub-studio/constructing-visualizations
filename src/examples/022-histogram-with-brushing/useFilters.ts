import { useMemo, useState } from 'react';
import type { Interval } from './Histogram';
import { matches, type Filters, type Key } from './config';
import type { PenguinRow } from './usePenguinsDataset';

export function useFilters(data: PenguinRow[] | null) {
  const [filters, setFilters] = useState<Filters>({});
  const filteredData = useMemo(
    () => data?.filter((row) => matches(row, filters)) ?? null,
    [data, filters],
  );
  function change(key: Key, range: Interval | null) {
    setFilters((previous) => {
      const next = { ...previous };
      if (range) next[key] = range;
      else delete next[key];
      return next;
    });
  }
  return { filters, filteredData, change, clear: () => setFilters({}) };
}
