import { select } from 'd3-selection';
import { area, type Series } from 'd3-shape';

export interface Minute {
  minute: number;
  shares: Map<string, number>;
}

export function renderAreas(
  layer: SVGGElement,
  layers: Series<Minute, string>[],
  x: (v: number) => number,
  y: (v: number) => number,
  color: (key: string) => string,
  labels: Map<string, string>,
) {
  const band = area<Series<Minute, string>[number]>()
    .x((point) => x(point.data.minute))
    .y0((point) => y(point[0]))
    .y1((point) => y(point[1]));
  const paths = select(layer)
    .selectAll<SVGPathElement, Series<Minute, string>>('path')
    .data(layers, (series) => series.key)
    .join('path')
    .attr('d', band)
    .attr('fill', (series) => color(series.key));
  paths
    .selectAll('title')
    .data((series) => [labels.get(series.key) ?? series.key])
    .join('title')
    .text((label) => label);
}

export function highlightAreas(layer: SVGGElement, hovered: string | null) {
  select(layer)
    .selectAll<SVGPathElement, Series<Minute, string>>('path')
    .attr('opacity', (d) => (hovered === null || d.key === hovered ? 1 : 0.2));
}
