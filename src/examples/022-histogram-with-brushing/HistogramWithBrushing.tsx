import { Histogram } from './Histogram';
import { attributes } from './config';
import { useFilters } from './useFilters';
import { usePenguinsDataset } from './usePenguinsDataset';
import { DataStatus } from './DataStatus';

export function HistogramWithBrushing() {
  const { data, error } = usePenguinsDataset();
  const { filters, filteredData, change, clear } = useFilters(data);
  if (error || !data?.length || !filteredData) {
    return (
      <div className="relative h-full w-full">
        <DataStatus data={data} error={error} />
      </div>
    );
  }
  const attribute = attributes[0];
  return (
    <main className="w-full h-full flex flex-col p-3 gap-2 overflow-auto">
      <header className="flex justify-between items-center">
        <h1 className="font-semibold">Histogram with Brushing</h1>
        <button onClick={clear}>Clear filters</button>
      </header>
      <p>
        {filteredData.length} of {data.length} matching records
      </p>
      <div className="flex-1 min-h-[240px]">
        <section className="flex flex-col min-h-[200px]">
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
      </div>
    </main>
  );
}
