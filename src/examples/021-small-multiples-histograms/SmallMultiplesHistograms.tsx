import { useMemo } from 'react';
import { Histogram } from './Histogram';
import { usePenguinsDataset } from './usePenguinsDataset';
import { prepareHistograms } from './prepareHistograms';
import { DataStatus } from './DataStatus';

const gridClasses = [
  'grid min-h-full w-full auto-rows-[minmax(310px,1fr)]',
  'grid-cols-1 gap-4 p-4 sm:grid-cols-2',
].join(' ');

// Repeat the same chart for four quantitative projections of one dataset.
export function SmallMultiplesHistograms() {
  const { data, error } = usePenguinsDataset();

  const prepared = useMemo(
    () => (data === null ? null : prepareHistograms(data)),
    [data],
  );

  if (error || !data?.length || prepared === null) {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <DataStatus data={data} error={error} />
      </div>
    );
  }

  return (
    <div className="h-full w-full overflow-y-auto">
      <div className={gridClasses}>
        {prepared.histograms.map(({ id, title, xAxisLabel, bins }) => (
          <div
            key={id}
            className="min-h-[310px] min-w-0 rounded border border-gray-200"
          >
            <Histogram
              title={title}
              xAxisLabel={xAxisLabel}
              bins={bins}
              yMax={prepared.yMax}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
