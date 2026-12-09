import { useMemo } from 'react';
import { Histogram } from './Histogram';
import { attributes } from './config';
import { useFilters } from './useFilters';
import { usePenguinsDataset } from './usePenguinsDataset';
import { DataStatus } from './DataStatus';

import { RecordsTable } from './RecordsTable';

export function CrossfilteringRecordsTable() {
  const { data, error } = usePenguinsDataset();
  const { filters, filteredData, change, clear } = useFilters(data);
  const rowIds = useMemo(
    () => new Map(data?.map((row, index) => [row, index])),
    [data],
  );
  if (error || !data?.length || !filteredData) {
    return (
      <div className="relative h-full w-full">
        <DataStatus data={data} error={error} />
      </div>
    );
  }
  return (
    <main className="w-full h-full flex flex-col p-3 gap-2 overflow-hidden">
      <header className="flex justify-between items-center">
        <h1 className="font-semibold">Crossfiltering with a Records Table</h1>
        <button onClick={clear}>Clear filters</button>
      </header>
      <p>
        {filteredData.length} of {data.length} matching records
      </p>
      <div
        className="grid grid-cols-1 sm:grid-cols-2
    flex-[2_1_0%] min-h-0 gap-2 overflow-auto"
      >
        {attributes.map((attribute) => (
          <section key={attribute.key} className="flex flex-col min-h-[200px]">
            <button
              className="text-sm self-end"
              onClick={() => change(attribute.key, null)}
            >
              Clear {attribute.label}
            </button>
            <Histogram
              data={data}
              filteredData={filteredData}
              value={attribute.value}
              label={attribute.label}
              interval={filters[attribute.key] ?? null}
              onInterval={(range) => change(attribute.key, range)}
            />
          </section>
        ))}
      </div>
      <RecordsTable {...{ filteredData, rowIds }} />
    </main>
  );
}
