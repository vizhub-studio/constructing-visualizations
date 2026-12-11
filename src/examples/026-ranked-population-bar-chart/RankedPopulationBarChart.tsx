import { DataStatus } from './DataStatus.tsx';
import { useMemo } from 'react';
import { usePopulationDataset } from './usePopulationDataset.ts';
import { useDimensions } from './useDimensions.ts';
import { rankCountries } from './rankCountries.ts';
import { PopulationPlot } from './PopulationPlot.tsx';

export function RankedPopulationBarChart() {
  const { data, error } = usePopulationDataset();
  const { ref, dimensions } = useDimensions();
  const rows = useMemo(() => (data ? rankCountries(data) : null), [data]);
  return (
    <div ref={ref} className="relative w-full h-full">
      <DataStatus
        data={rows}
        error={error}
        loadingMessage="Loading population…"
        emptyMessage="No matching country records"
      />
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
