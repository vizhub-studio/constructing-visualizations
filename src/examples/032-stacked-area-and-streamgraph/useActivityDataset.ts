import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
export interface Activity {
  tier_code: string;
  tier_label: string;
  minute_of_day: number;
  diary_minute: number;
  weighted_minutes: number;
  share: number;
}

export function parseActivity(row: Record<string, string>): Activity {
  return {
    tier_code: row.tier_code,
    tier_label: row.tier_label,
    minute_of_day: row.minute_of_day?.trim() ? Number(row.minute_of_day) : NaN,
    diary_minute: row.diary_minute?.trim() ? Number(row.diary_minute) : NaN,
    weighted_minutes: row.weighted_minutes?.trim()
      ? Number(row.weighted_minutes)
      : NaN,
    share: row.share?.trim() ? Number(row.share) : NaN,
  };
}

export function useActivityDataset() {
  const [data, setData] = useState<Activity[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    csv(
      import.meta.env.BASE_URL + 'datasets/atus/atus_streamgraph.csv',
      init,
      parseActivity,
    )
      .then((records) => {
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
      })
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(String(err));
      });
    return () => controller.abort();
  }, []);
  return { data, error };
}
