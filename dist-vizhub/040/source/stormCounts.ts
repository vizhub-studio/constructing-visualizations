import { rollup } from 'd3-array';
import type { Storm } from './useStormDataset';

export const months = Array.from({ length: 12 }, (_, i) => i + 1);
const month = (row: Storm) => Number(row.begin_date.slice(5, 7));
const state = (row: Storm) => row.state.trim().toUpperCase();

export function countReports(storms: Storm[]) {
  const records = storms.filter(
    (row) => row.begin_date.startsWith('2024-') && months.includes(month(row)),
  );
  const byMonth = rollup(records, (rows) => rows.length, month);
  const byState = rollup(records, (rows) => rows.length, state);
  const byMonthAndState = rollup(records, (rows) => rows.length, month, state);
  return {
    byMonth,
    byState,
    byMonthAndState,
    total: records.length,
    maximum: Math.max(1, ...byState.values()),
  };
}
