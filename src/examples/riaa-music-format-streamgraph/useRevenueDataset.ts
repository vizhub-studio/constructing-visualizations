import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import { parseRevenue, type Revenue, type RevenueRow } from './parseRevenue';

const path = 'datasets/riaa-us-revenue/riaa-us-revenue.csv';
const columns = ['format', 'group', 'year', 'revenue'];

export function useRevenueDataset() {
  const [data, setData] = useState<Revenue[] | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    const abort = new AbortController();
    csv(path, { signal: abort.signal })
      .then((rows) => {
        if (
          !rows.length ||
          columns.some((key) => !rows.columns.includes(key))
        ) {
          throw new Error('Missing RIAA data or columns');
        }
        const parsed = rows.map((row) =>
          parseRevenue(row as unknown as RevenueRow),
        );
        if (!abort.signal.aborted) setData(parsed);
      })
      .catch(() => {
        if (!abort.signal.aborted) setError(true);
      });
    return () => abort.abort();
  }, []);
  return { data, error };
}
