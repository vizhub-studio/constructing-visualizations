import { select } from 'd3-selection';
import type { ColorScale } from './ColorScale';
import { missingColor } from './config';
import { countyId, type CountyFeature } from './geo';

const paths = (layer: SVGGElement) =>
  select(layer).selectAll<SVGPathElement, CountyFeature>('path');

// The color of every county, computed once per scale/data change. This is the
// expensive channel, so it is memoized by the caller and only applied here.
export function colorByCounty(
  lookup: Map<string, number>,
  colorScale: ColorScale,
) {
  const { color } = colorScale;
  const fillColors = new Map<string, string>();
  for (const [geoid, value] of lookup) fillColors.set(geoid, color(value));
  return fillColors;
}

export function renderFillColors(
  layer: SVGGElement,
  fillColors: Map<string, string>,
) {
  paths(layer).attr('fill', (feature) => {
    return fillColors.get(countyId(feature)) ?? missingColor;
  });
}
