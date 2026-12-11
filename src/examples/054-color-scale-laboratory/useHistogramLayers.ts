import { useMemo, useRef } from 'react';

export function useHistogramLayers() {
  const bars = useRef<SVGGElement>(null);
  const bands = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const brush = useRef<SVGGElement>(null);
  // Stable identity lets the memoized SVG skip re-rendering while brushing.
  return useMemo(
    () => ({ bars, bands, xAxis, yAxis, brush }),
    [bars, bands, xAxis, yAxis, brush],
  );
}

export type HistogramLayers = ReturnType<typeof useHistogramLayers>;
