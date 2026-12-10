import { schemeTableau10 } from 'd3-scale-chromatic';
import type { MacroRow } from './useMacroDataset';

export const left = 62,
  right = 22,
  top = 12,
  bottom = 48;
export const date = (row: MacroRow) => new Date(row.date + 'T00:00:00Z');
export const series = [
  {
    label: 'Federal funds rate',
    color: schemeTableau10[0],
    value: (row: MacroRow) => row.fed_funds_rate,
  },
  {
    label: '10-year Treasury rate',
    color: schemeTableau10[1],
    value: (row: MacroRow) => row.treasury_10y,
  },
];
