import { select } from 'd3-selection';
import { dimmedOpacity, missingColor } from './config';
import { countyId, type CountyFeature } from './geo';
import type { Interval } from './types';

export interface RenderFillsOptions {
  lookup: Map<string, number>;
  color: (value: number) => string;
  brushed: Interval | null;
}

const isBrushed = (value: number, brushed: Interval | null) =>
  brushed === null || (value >= brushed[0] && value <= brushed[1]);

// Counties outside the brushed interval fade; counties without data stay gray.
export function renderFills(
  layer: SVGGElement,
  { lookup, color, brushed }: RenderFillsOptions,
) {
  const rate = (feature: CountyFeature) => lookup.get(countyId(feature));

  select(layer)
    .selectAll<SVGPathElement, CountyFeature>('path')
    .attr('fill', (feature) => {
      const value = rate(feature);
      return value === undefined ? missingColor : color(value);
    })
    .attr('fill-opacity', (feature) => {
      const value = rate(feature);
      return value === undefined || isBrushed(value, brushed)
        ? 1
        : dimmedOpacity;
    });
}
