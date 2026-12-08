import { select } from 'd3-selection';
import type { scaleBand } from 'd3-scale';
import type { Population } from './usePopulationDataset';
import { population, country } from './rankCountries';

export function renderBars(
  layer: SVGGElement,
  rows: Population[],
  x: (v: number) => number,
  y: ReturnType<typeof scaleBand<string>>,
) {
  select(layer)
    .selectAll<SVGRectElement, Population>('rect')
    .data(rows, country)
    .join('rect')
    .attr('x', x(0))
    .attr('y', (row) => y(country(row))!)
    .attr('height', y.bandwidth())
    .attr('width', (row) => x(population(row)) - x(0))
    .attr('fill', 'black');
}

