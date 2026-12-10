import { useMemo } from 'react';
import { useMacroDataset } from './useMacroDataset';
import { useDimensions } from './useDimensions';
import { datedRows } from './datedRows';
import { makeScales } from './makeScales';
import { makeSamples } from './makeSamples';
import { left, right, top, bottom } from './config';
import { useGridLookup } from './useGridLookup';

export function useQuantizedRates(active: string | null, cellSize: number) {
  const { data, error } = useMacroDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const rows = useMemo(() => datedRows(data), [data]);
  const scales = useMemo(
    () => (rows ? makeScales(rows, width, height) : null),
    [rows, width, height],
  );
  const points = useMemo(
    () => (rows && scales ? makeSamples(rows, scales, active) : []),
    [rows, scales, active],
  );
  const lookup = useGridLookup(
    points,
    width - left - right,
    height - top - bottom,
    cellSize,
  );
  return { ref, width, height, rows, scales, error, points, lookup };
}
