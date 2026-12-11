import { select } from 'd3-selection';
import { countyId, type CountyFeature } from './geo';

export function renderCounties(
  layer: SVGGElement,
  features: CountyFeature[],
  path: (feature: CountyFeature) => string | null,
) {
  select(layer)
    .selectAll<SVGPathElement, CountyFeature>('path')
    .data(features, countyId)
    .join('path')
    .attr('d', path)
    .attr('stroke', 'white')
    .attr('stroke-width', 0.25);
}
