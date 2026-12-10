import { useDimensions } from './useDimensions';
import { usePenguinsDataset } from './usePenguinsDataset';
import { useRowsAndColumnsSummary } from './useRowsAndColumnsSummary';
import { DataStatus } from './DataStatus';

export function LoadingAndSummarizingData() {
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error } = usePenguinsDataset();
  const summary = useRowsAndColumnsSummary(data);

  const { width, height } = dimensions;

  return (
    <div ref={divRef} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Summary of the Palmer Penguins dataset"
      >
        {summary && width > 0 && height > 0 && (
          <text x={width / 2} y={height / 2} textAnchor="middle"
            dominantBaseline="middle" fontSize={28}>
            Rows: {summary.rows}, Columns: {summary.columns}
          </text>
        )}
      </svg>
    </div>
  );
}
