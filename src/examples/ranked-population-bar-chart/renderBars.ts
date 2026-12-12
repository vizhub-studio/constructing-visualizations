import type { Selection } from 'd3-selection';
import type { scaleBand } from 'd3-scale';
import type { Population } from './parsePopulation.ts';
import { population, country } from './rankCountries.ts';

export function renderBars(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  rows: Population[],
  x: (v: number) => number,
  y: ReturnType<typeof scaleBand<string>>,
) {
  selection
    .selectAll<SVGRectElement, Population>('rect')
    .data(rows, country)
    .join('rect')
    .attr('x', x(0))
    .attr('y', (row) => y(country(row)) ?? 0)
    .attr('height', y.bandwidth())
    .attr('width', (row) => x(population(row)) - x(0))
    .attr('fill', 'black');
}
