import { select } from 'd3-selection';
import { areaLabel } from 'd3-area-label';
import type { Area, SeriesPoint } from 'd3-shape';
import type { AnnualRevenue, MusicModel } from './musicModel';

export function renderLabels(
  layer: SVGGElement,
  layers: MusicModel['layers'],
  shape: Area<SeriesPoint<AnnualRevenue>>,
) {
  const place = areaLabel(shape).minHeight(14).padding(0.12);
  select(layer)
    .selectAll<SVGTextElement, MusicModel['layers'][number]>('text')
    .data(layers, (d) => d.key)
    .join('text')
    .attr('font-size', 14)
    .attr('font-weight', 600)
    .attr('fill', 'white')
    .attr('pointer-events', 'none')
    .text((d) => d.key)
    .each(function (d) {
      const placement = place.call(this, d);
      select(this)
        .attr('visibility', placement.failed || placement.scale < 0.8
          ? 'hidden' : null)
        .attr('transform', placement.toString());
    });
}

export function highlightLabels(layer: SVGGElement, active: string | null) {
  select(layer)
    .selectAll<SVGTextElement, MusicModel['layers'][number]>('text')
    .attr('opacity', (d) => active === null || active === d.key ? 1 : 0.18);
}
