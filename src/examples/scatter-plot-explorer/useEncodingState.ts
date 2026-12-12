import { useMemo, useState } from 'react';
import { defaultXKey, defaultYKey, getColumn } from './columns';

export function useEncodingState() {
  const [xKey, setXKey] = useState(defaultXKey);
  const [yKey, setYKey] = useState(defaultYKey);
  const xColumn = useMemo(() => getColumn(xKey), [xKey]);
  const yColumn = useMemo(() => getColumn(yKey), [yKey]);
  return useMemo(
    () => ({ xKey, setXKey, yKey, setYKey, xColumn, yColumn }),
    [xKey, yKey, xColumn, yColumn],
  );
}
