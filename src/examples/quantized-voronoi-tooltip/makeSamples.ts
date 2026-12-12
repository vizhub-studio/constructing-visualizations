import type { makeScales } from './makeScales';
import type { MacroRow } from './parseMacroRow';
import { left, top, series } from './config';
import { date } from './datedRows';

export function makeSamples(
  rows: MacroRow[],
  scales: NonNullable<ReturnType<typeof makeScales>>,
  active: string | null,
) {
  return series
    .filter((item) => !active || active === item.label)
    .flatMap((item) =>
      rows
        .filter((row) => Number.isFinite(item.value(row)))
        .map((row) => ({
          x: scales.x(date(row)) - left,
          y: scales.y(item.value(row)) - top,
          date: row.date,
          value: item.value(row),
          series: item.label,
          color: item.color,
        })),
    );
}
