import { useMemo } from 'react';
import { useMacroDataset } from './useMacroDataset';
import { useDimensions } from './useDimensions';
import { datedRows } from './datedRows';
import { makeScales } from './makeScales';
import { makeSamples } from './makeSamples';
import { useGridLookup } from './useGridLookup';

export function useQuantizedRates(active: string | null, cellSize: number) {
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
  const points = useMemo(
    () => (rows && scales ? makeSamples(rows, scales, active) : []),
    [rows, scales, active],
  );
  const lookup = useGridLookup(points, dimensions, cellSize);
  return { ref, dimensions, rows, scales, error, points, lookup };
}
