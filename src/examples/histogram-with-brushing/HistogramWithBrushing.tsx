import { clearButton } from './clearButton';
import { HistogramPanel } from './HistogramPanel';
import { attributes } from './config';
import { useFilters } from './useFilters';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { DataStatus } from './DataStatus';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function HistogramWithBrushing() {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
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
        <button className={clearButton} onClick={clear}>
          Clear filters
        </button>
      </header>
      <p>
        {filteredData.length} of {data.length} matching records
      </p>
      <div className="flex-1 min-h-[220px]">
        <HistogramPanel
          attribute={attribute}
          data={data}
          filteredData={filteredData}
          interval={filters[attribute.key] ?? null}
          onChange={(range) => change(attribute.key, range)}
        />
      </div>
    </main>
  );
}
