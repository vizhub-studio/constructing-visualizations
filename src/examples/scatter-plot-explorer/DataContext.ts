import { createContext, useContext } from 'react';
import type { ScaleOrdinal } from 'd3-scale';
import type { PenguinRow } from './PenguinRow';

export interface DataContextValue {
  data: PenguinRow[] | null;
  error: string | null;
  colorScale: ScaleOrdinal<string, string> | null;
}

export const DataContext = createContext<DataContextValue | null>(null);

export function useData(): DataContextValue {
  const value = useContext(DataContext);
  if (!value) {
    throw new Error('useData must be used within a DataProvider');
  }
  return value;
}
