import { select } from 'd3-selection';
import { countyId, type CountyFeature } from './geo';
import { missingColor } from './config';

export interface RenderCountiesOptions {
  features: CountyFeature[];
  lookup: Map<string, number>;
  path: (feature: CountyFeature) => string | null;
  color: (value: number) => string;
}

const dollars = (value: number) => '$' + value.toLocaleString('en-US');
const label = (id: string, value: number | undefined) =>
  `${id}: ${value === undefined ? 'No income data' : dollars(value)}`;

export function renderCounties(
  layer: SVGGElement,
  { features, lookup, path, color }: RenderCountiesOptions,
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
      return value === undefined ? missingColor : color(value);
    });
  paths
    .selectAll('title')
    .data((feature) => {
      const id = countyId(feature);
      return [label(id, lookup.get(id))];
    })
    .join('title')
    .text((text) => text);
}
