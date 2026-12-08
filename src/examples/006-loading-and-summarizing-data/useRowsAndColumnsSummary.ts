import { useMemo } from 'react';
import type { PenguinRow } from './usePenguinsDataset';

export interface Summary {
  rows: number;
  columns: number;
}

export function useRowsAndColumnsSummary(
  data: PenguinRow[] | null,
): Summary | null {
  return useMemo(() => {
    if (!data) return null;
    return {
      rows: data.length,
      columns: data.length ? Object.keys(data[0]).length : 0,
    };
  }, [data]);
}
