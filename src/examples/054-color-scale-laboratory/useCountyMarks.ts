import { useEffect, useMemo, type RefObject } from 'react';
import type { GeoPath } from 'd3-geo';
import type { ColorScale } from './ColorScale';
import type { Counties } from './geo';
import { renderCounties } from './renderCounties';
import { colorByCounty } from './renderFills';
import type { Interval } from './types';
import { useCountyHighlights } from './useCountyHighlights';

interface Options {
  geometry: Counties | null;
  path: GeoPath | null;
  lookup: Map<string, number> | null;
  colorScale: ColorScale | null;
  brushed: Interval | null;
}

export function useCountyMarks(
  layer: RefObject<SVGGElement | null>,
  { geometry, path, lookup, colorScale, brushed }: Options,
) {
  // Expensive per-county color work happens only when data or scale changes.
  const fillColors = useMemo(
    () => (lookup && colorScale ? colorByCounty(lookup, colorScale) : null),
    [lookup, colorScale],
  );
  useEffect(() => {
    if (!geometry || !path || !layer.current) return;
    renderCounties(layer.current, geometry.features, path);
  }, [layer, geometry, path]);
  useCountyHighlights(layer, { path, lookup, fillColors, brushed });
}
