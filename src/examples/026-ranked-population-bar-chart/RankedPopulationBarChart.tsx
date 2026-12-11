import { DataStatus } from './DataStatus';
import { useMemo } from 'react';
import { usePopulationDataset } from './usePopulationDataset';
import { useDimensions } from './useDimensions';
import { rankCountries } from './rankCountries';
import { PopulationPlot } from './PopulationPlot';

export function RankedPopulationBarChart() {
  const { data, error } = usePopulationDataset();
  const { ref, dimensions } = useDimensions();
  const rows = useMemo(() => (data ? rankCountries(data) : null), [data]);
  return (
    <div ref={ref} className="relative w-full h-full">
      <DataStatus data={rows} error={error}
        loadingMessage="Loading population…" emptyMessage="No matching country records" />
      {!error && rows?.length && dimensions ? (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Top ten countries by population in 2024"
        >
          <PopulationPlot {...{ rows, ...dimensions }} />
        </svg>
      ) : null}
    </div>
  );
}
