import { useMemo } from 'react';
import { usePopulationDataset } from './usePopulationDataset';
import { useDimensions } from './useDimensions';
import { rankCountries } from './rankCountries';
import { PopulationPlot } from './PopulationPlot';

export function RankedPopulationBarChart() {
  const { data, error } = usePopulationDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const rows = useMemo(() => (data ? rankCountries(data) : null), [data]);
  return (
    <div ref={ref} className="relative w-full h-full">
      {error ? (
        <p role="alert">{error}</p>
      ) : !rows ? (
        <p>Loading population…</p>
      ) : !rows.length ? (
        <p>No matching country records</p>
      ) : (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Top ten countries by population in 2024"
        >
          <PopulationPlot {...{ rows, width, height }} />
        </svg>
      )}
    </div>
  );
}
