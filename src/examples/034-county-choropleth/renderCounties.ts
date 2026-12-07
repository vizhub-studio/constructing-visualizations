import { select } from 'd3-selection';
import { countyId, type CountyFeature } from './geo';
import { color, missing } from './color';

export function renderCounties(
  layer: SVGGElement,
  features: CountyFeature[],
  lookup: Map<string, number>,
  path: (f: CountyFeature) => string | null,
) {
  const paths = select(layer)
    .selectAll<SVGPathElement, CountyFeature>('path')
    .data(features, countyId)
    .join('path')
    .attr('d', path)
    .attr('stroke', 'white')
    .attr('stroke-width', 0.25)
    .attr('fill', (feature) => {
      const value = lookup.get(countyId(feature));
      return value === undefined ? missing : color(value);
    });
  paths
    .selectAll('title')
    .data((feature) => {
      const id = countyId(feature),
        value = lookup.get(id);
      return [
        id +
          ': ' +
          (value === undefined
            ? 'No income data'
            : '$' + value.toLocaleString('en-US')),
      ];
    })
    .join('title')
    .text((label) => label);
}
