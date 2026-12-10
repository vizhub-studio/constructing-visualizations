import { useMemo, type ReactNode } from 'react';
import { DataContext } from './DataContext';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useColorScale } from './useColorScale';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function DataProvider({ children }: { children: ReactNode }) {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const colorScale = useColorScale(data);

  const value = useMemo(
    () => ({ data, error, colorScale }),
    [data, error, colorScale],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
