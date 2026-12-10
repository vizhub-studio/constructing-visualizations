import { useCallback, useMemo, useState } from 'react';
import { useThrottledCallback } from './useThrottledCallback';
import { filterByBrush, type DomainRect } from './brushPredicate';
import { brushThrottleInterval } from './brushConfig';
import type { NumericColumn } from './columns';
import type { PenguinRow } from './usePenguinsDataset';

interface Encoding {
  xColumn: NumericColumn;
  yColumn: NumericColumn;
  setXKey: (key: string) => void;
  setYKey: (key: string) => void;
}

// The brush state: the data-space rectangle, a throttled setter for the drag,
// and the rows inside it. With no brush every row passes.
export function useBrushSelection(data: PenguinRow[] | null, enc: Encoding) {
  const { xColumn, yColumn, setXKey, setYKey } = enc;
  const [brushRange, setBrushRange] = useState<DomainRect | null>(null);

  // Changing an encoding moves every mark, so the old rectangle no longer
  // means the same thing. Clear the brush whenever the axes change.
  const onXChange = useCallback(
    (key: string) => {
      setXKey(key);
      setBrushRange(null);
    },
    [setXKey],
  );
  const onYChange = useCallback(
    (key: string) => {
      setYKey(key);
      setBrushRange(null);
    },
    [setYKey],
  );

  // Brushing emits a rectangle on every pointer move. Throttling caps the
  // work at one update per interval; the trailing edge commits the final
  // rectangle.
  const onBrush = useThrottledCallback(setBrushRange, brushThrottleInterval);

  const filteredData = useMemo(
    () => filterByBrush(data, brushRange, xColumn.accessor, yColumn.accessor),
    [data, brushRange, xColumn, yColumn],
  );

  const setters = { setXKey: onXChange, setYKey: onYChange };
  return { brushRange, onBrush, setters, filteredData };
}
