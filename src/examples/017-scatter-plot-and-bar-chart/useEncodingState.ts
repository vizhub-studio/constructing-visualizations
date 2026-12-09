import { useMemo, useState } from 'react';
import { defaultXKey, defaultYKey, getColumn } from './columns';

// The menu state: which column keys are on the x and y axes, and the column
// definitions those keys select.
export function useEncodingState() {
  const [xKey, setXKey] = useState(defaultXKey);
  const [yKey, setYKey] = useState(defaultYKey);
  const xColumn = useMemo(() => getColumn(xKey), [xKey]);
  const yColumn = useMemo(() => getColumn(yKey), [yKey]);
  return { xKey, setXKey, yKey, setYKey, xColumn, yColumn };
}
