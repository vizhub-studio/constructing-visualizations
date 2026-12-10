import { useMemo } from 'react';
import { useMacroDataset } from './useMacroDataset';
import { useDimensions } from './useDimensions';
import { datedRows } from './datedRows';
import { makeScales } from './scales';
import { LinePlot } from './LinePlot';
import { useActiveSeries } from './useActiveSeries';

export function MultiLineChart() {
  const { data, error } = useMacroDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const { active, legend } = useActiveSeries();
  const rows = useMemo(() => datedRows(data), [data]);
  const scales = useMemo(
    () => (rows ? makeScales(rows, width, height) : null),
    [rows, width, height],
  );
  return (
    <main className="w-full h-full flex flex-col">
      <div ref={ref} className="relative flex-1 min-h-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : !rows ? (
          <p>Loading rates…</p>
        ) : !scales ? null : (
          <svg
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label="Two monthly US interest rates"
          >
            <LinePlot {...{ rows, scales, width, height, active }} />
          </svg>
        )}
      </div>
      {legend}
    </main>
  );
}
