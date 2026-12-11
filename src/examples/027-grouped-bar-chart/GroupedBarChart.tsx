import { DataStatus } from './DataStatus';
import { useMemo } from 'react';
import { useDimensions } from './useDimensions';
import { useReligionDataset } from './useReligionDataset';
import { religionPopulations } from './model';
import { GroupedBarPlot } from './GroupedBarPlot';

export function GroupedBarChart() {
  const { data, error } = useReligionDataset();
  const { ref, dimensions } = useDimensions();
  const model = useMemo(
    () => (data ? religionPopulations(data) : null),
    [data],
  );
  return (
    <div ref={ref} className="relative w-full h-full">
      <DataStatus data={model?.bars ?? null} error={error}
        loadingMessage="Loading religion data…" emptyMessage="No religion records" />
      {!error && model?.bars.length && dimensions ? (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Estimated religious populations in 2020"
        >
          <GroupedBarPlot {...{ ...dimensions, model }} />
        </svg>
      ) : null}
    </div>
  );
}
