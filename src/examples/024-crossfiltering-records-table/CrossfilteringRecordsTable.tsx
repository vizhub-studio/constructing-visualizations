import { useMemo, useState } from 'react';
import { Histogram, type Interval } from './Histogram';
import { attributes, matches, type Filters, type Key } from './config';
import { usePenguinsDataset } from './usePenguinsDataset';

const columns = [
  'species',
  'island',
  'bill_length_mm',
  'bill_depth_mm',
  'flipper_length_mm',
  'body_mass_g',
  'sex',
  'year',
] as const;

export function CrossfilteringRecordsTable() {
  const { data, error } = usePenguinsDataset();
  const [filters, setFilters] = useState<Filters>({});
  const filteredData = useMemo(
    () => data?.filter((row) => matches(row, filters)) ?? null,
    [data, filters],
  );
  const rowIds = useMemo(
    () => new Map(data?.map((row, index) => [row, index])),
    [data],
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
  return (
    <main className="w-full h-full flex flex-col p-3 gap-2 overflow-hidden">
      <header className="flex justify-between items-center">
        <h1 className="font-semibold">Crossfiltering with a Records Table</h1>
        <button onClick={() => setFilters({})}>Clear filters</button>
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
      <section className="flex-[1_1_0%] min-h-0 overflow-auto">
        <p>
          Showing {Math.min(20, filteredData.length)} of {filteredData.length}{' '}
          matching records
        </p>
        <table className="w-full text-sm">
          <thead>
            <tr>
              {columns.map((key) => (
                <th key={key} className="text-left p-1">
                  {key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.slice(0, 20).map((row) => (
              <tr key={rowIds.get(row)} className="border-t">
                {columns.map((column) => (
                  <td key={column} className="p-1">
                    {Number.isNaN(row[column]) ? '—' : row[column]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
