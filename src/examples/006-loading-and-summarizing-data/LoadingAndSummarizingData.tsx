import { useDimensions } from './useDimensions';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useRowsAndColumnsSummary } from './useRowsAndColumnsSummary';
import { DataStatus } from './DataStatus';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function LoadingAndSummarizingData() {
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const summary = useRowsAndColumnsSummary(data);

  return (
    <div ref={divRef} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Summary of the Palmer Penguins dataset"
      >
        {summary && dimensions && (
          <text
            x={dimensions.width / 2}
            y={dimensions.height / 2}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={28}
          >
            Rows: {summary.rows}, Columns: {summary.columns}
          </text>
        )}
      </svg>
    </div>
  );
}
