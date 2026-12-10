import type { MacroRow } from './parseMacroRow';

export const date = (row: MacroRow) => new Date(row.date + 'T00:00:00Z');

export function datedRows(data: MacroRow[] | null) {
  return (
    data
      ?.filter((row) => Number.isFinite(+date(row)))
      .sort((a, b) => +date(a) - +date(b)) ?? null
  );
}
