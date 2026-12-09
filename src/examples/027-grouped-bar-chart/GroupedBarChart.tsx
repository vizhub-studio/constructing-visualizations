import { useMemo } from 'react';
import { useDimensions } from './useDimensions';
import { useReligionDataset } from './useReligionDataset';
import { religionPopulations } from './model';
import { GroupedBarPlot } from './GroupedBarPlot';

export function GroupedBarChart() {
  const { data, error } = useReligionDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const model = useMemo(
    () => (data ? religionPopulations(data) : null),
    [data],
  );
  return (
    <div ref={ref} className="relative w-full h-full">
      {error ? (
        <p role="alert">{error}</p>
      ) : data === null ? (
        <p>Loading religion data…</p>
      ) : !data.length ? (
        <p>No religion records</p>
      ) : (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Estimated religious populations in 2020"
        >
          {model && <GroupedBarPlot {...{ width, height, model }} />}
        </svg>
      )}
    </div>
  );
}
