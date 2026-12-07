import { useMemo, useState } from 'react';
import { Histogram, type Interval } from './Histogram';
import { attributes, matches, type Filters, type Key } from './config';
import { usePenguinsDataset } from './usePenguinsDataset';

export function HistogramWithBrushing() {
  const { data, error } = usePenguinsDataset();
  const [filters, setFilters] = useState<Filters>({});
  const filteredData = useMemo(
    () => data?.filter((row) => matches(row, filters)) ?? null,
    [data, filters],
  );
  function change(key: Key, range: Interval | null) {
    setFilters((previous) => {
      const next = { ...previous };
      if (range) next[key] = range;
      else delete next[key];
      return next;
    });
  }
  if (error) return <p role="alert">{error}</p>;
  if (data?.length === 0) return <p>No penguin records.</p>;
  if (!data || !filteredData) return <p>Loading penguins…</p>;
  const attribute = attributes[0];
  return (
    <main className="w-full h-full flex flex-col p-3 gap-2 overflow-auto">
      <header className="flex justify-between items-center">
        <h1 className="font-semibold">Histogram with Brushing</h1>
        <button onClick={() => setFilters({})}>Clear filters</button>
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
