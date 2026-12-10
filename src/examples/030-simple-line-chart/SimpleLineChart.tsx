import { useMemo } from 'react';
import { useMacroDataset } from './useMacroDataset';
import { useDimensions } from './useDimensions';
import { datedRows } from './datedRows';
import { makeScales } from './scales';
import { LinePlot } from './LinePlot';

export function SimpleLineChart() {
  const { data, error } = useMacroDataset();
  const { ref, dimensions } = useDimensions();
  const rows = useMemo(() => datedRows(data), [data]);
  const scales = useMemo(
    () =>
      rows && dimensions
        ? makeScales(rows, dimensions.width, dimensions.height)
        : null,
    [rows, dimensions],
  );
  return (
    <main className="w-full h-full flex flex-col">
      <div ref={ref} className="relative flex-1 min-h-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : !rows ? (
          <p>Loading rates…</p>
        ) : !scales || !dimensions ? null : (
          <svg
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label="Monthly US unemployment rate"
          >
            <LinePlot {...{ rows, scales, ...dimensions }} />
          </svg>
        )}
      </div>
    </main>
  );
}
