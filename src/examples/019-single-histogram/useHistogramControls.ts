import { useCallback, useMemo, useState } from 'react';
import type { HistogramBin } from './binAccessors';
import { defaultAttributeKey, getAttribute } from './attributes';
import { defaultBinCount } from './config';

// The menu and slider choose how the data is binned; hovering a bar picks one
// bin for the readout.
export function useHistogramControls() {
  const [attributeKey, setAttributeKey] = useState(defaultAttributeKey);
  const attribute = useMemo(() => getAttribute(attributeKey), [attributeKey]);
  const [binCount, setBinCount] = useState(defaultBinCount);
  const [hoveredBin, setHoveredBin] = useState<HistogramBin | null>(null);

  // A new attribute or bin count invalidates the intervals behind the pointer.
  const changeAttribute = useCallback((key: string) => {
    setAttributeKey(key);
    setHoveredBin(null);
  }, []);

  const changeBinCount = useCallback((value: number) => {
    setBinCount(value);
    setHoveredBin(null);
  }, []);

  return {
    attributeKey,
    attribute,
    binCount,
    hoveredBin,
    setHoveredBin,
    changeAttribute,
    changeBinCount,
  };
}

export type HistogramControls = ReturnType<typeof useHistogramControls>;
