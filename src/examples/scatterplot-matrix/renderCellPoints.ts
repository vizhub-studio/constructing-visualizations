import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import type { Cell, County } from './countyIndicators';
import { pointColor, pointRadius, pointOpacity } from './config';

export function renderCellPoints(
  g: Selection<SVGGElement, Cell, null, undefined>,
  cell: Cell,
  size: number,
  x: ScaleLinear<number, number> | null,
  y: ScaleLinear<number, number> | null,
) {
  g.selectAll<SVGCircleElement, County>('circle')
    .data(x && y ? cell.points : [], (d) => d.fips)
    .join('circle')
    .attr('cx', (d) => x!(cell.x.value(d)))
    .attr('cy', (d) => size - y!(cell.y.value(d)))
    .attr('r', pointRadius)
    .attr('fill', pointColor)
    .attr('opacity', pointOpacity);
}
