import { useEffect, useRef, type RefObject } from 'react';
import type { GeoPath } from 'd3-geo';
import { buildHighlights, renderHighlights } from './countyHighlights';
import { renderFillColors } from './renderFills';
import type { HighlightEntry, Interval } from './types';

interface Options {
  path: GeoPath | null;
  lookup: Map<string, number> | null;
  fillColors: Map<string, string> | null;
  brushed: Interval | null;
}

export function useCountyHighlights(
  layer: RefObject<SVGGElement | null>,
  { path, lookup, fillColors, brushed }: Options,
) {
  const cache = useRef<{
    path: GeoPath | null;
    colors: Map<string, string> | null;
    entries: HighlightEntry[];
  }>({ path: null, colors: null, entries: [] });
  const applied = useRef<Interval | null>(null);

  // Recolor only when the scale changes; a brush move just swaps the counties
  // crossing an edge between their color and the non-highlighted color.
  useEffect(() => {
    if (!path || !lookup || !fillColors || !layer.current) return;
    if (cache.current.path !== path || cache.current.colors !== fillColors) {
      renderFillColors(layer.current, fillColors);
      const entries = buildHighlights(layer.current, lookup, fillColors);
      cache.current = { path, colors: fillColors, entries };
      applied.current = null;
    }
    renderHighlights(cache.current.entries, applied.current, brushed);
    applied.current = brushed;
  }, [layer, path, lookup, fillColors, brushed]);
}
