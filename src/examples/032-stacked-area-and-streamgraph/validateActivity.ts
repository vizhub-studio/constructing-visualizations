import type { Activity } from './parseActivity';

export function validateActivity(records: Activity[]) {
  const totals = new Map<number, number>();
  const buckets = new Set<string>();
  for (const row of records) {
    const m = row.minute_of_day;
    const id = m + ':' + row.tier_code;
    if (
      !Number.isInteger(m) ||
      m < 0 ||
      m >= 1440 ||
      !row.tier_code ||
      buckets.has(id) ||
      !Number.isFinite(row.share) ||
      row.share < 0 ||
      row.share > 1
    ) {
      throw new Error('Invalid activity bucket at minute ' + m);
    }
    buckets.add(id);
    totals.set(m, (totals.get(m) ?? 0) + row.share);
  }
  // The export rounds each tier to six decimals. A complete minute sums to one.
  if (
    totals.size !== 1440 ||
    [...totals.values()].some((total) => Math.abs(total - 1) > 0.00001)
  ) {
    throw new Error('Incomplete activity shares for the 24-hour diary');
  }
  return records;
}
