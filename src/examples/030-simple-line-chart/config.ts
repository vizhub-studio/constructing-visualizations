import type { MacroRow } from './useMacroDataset';

export const date = (row: MacroRow) => new Date(row.date + 'T00:00:00Z');
export const unemployment = (row: MacroRow) => row.unemployment_rate;

