import { useMemo } from 'react';
import { rateValue, year } from './config';
import { useUnemployment } from './useUnemployment';

export function useRates() {
  const { data, error } = useUnemployment();
  const filteredData = useMemo(() => {
    if (!data) return null;
    return data.filter(
      (row) => row.year === year && Number.isFinite(rateValue(row)),
    );
  }, [data]);
  const lookup = useMemo(() => {
    if (!filteredData) return null;
    return new Map(
      filteredData.map((row): [string, number] => [row.geoid, rateValue(row)]),
    );
  }, [filteredData]);
  const values = useMemo(
    () => filteredData?.map(rateValue) ?? null,
    [filteredData],
  );

  return { error, lookup, values };
}
