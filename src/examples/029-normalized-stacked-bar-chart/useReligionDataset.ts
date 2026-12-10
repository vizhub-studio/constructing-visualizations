import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import { parseReligionRow, type ReligionRow } from './parseReligionRow';

export type { ReligionRow } from './parseReligionRow';

// Existing course snapshot; zeros may include suppressed source estimates.
export function useReligionDataset() {
  const [data, setData] = useState<ReligionRow[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    csv(
      import.meta.env.BASE_URL + 'datasets/pew-religion/pew_religion.csv',
      { signal: controller.signal },
      parseReligionRow,
    )
      .then((rows) => {
        if (!controller.signal.aborted) setData(rows);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(String(err));
      });
    return () => controller.abort();
  }, []);
  return { data, error };
}
