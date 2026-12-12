import type { Selection } from 'd3-selection';
import type { ScaleBand, ScaleLinear } from 'd3-scale';
import { measureValue } from './groupedBars.ts';
import type { GroupedCell } from './GroupedCell.ts';
import type { Measure } from './groupings.ts';
import { cellKey } from './config.ts';

export function renderBars(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  cells: GroupedCell[],
  measure: Measure,
  x0: ScaleBand<string>,
  x1: ScaleBand<string>,
  y: ScaleLinear<number, number>,
  color: (group: string) => string,
) {
  selection
    .selectAll<SVGRectElement, GroupedCell>('rect')
    .data(cells, cellKey)
    .join('rect')
    .attr('data-key', cellKey)
    .attr('x', (cell) => x0(cell.language)! + x1(cell.group)!)
    .attr('width', x1.bandwidth())
    .attr('y', (cell) => y(measureValue(cell, measure)))
    .attr('height', (cell) => y(0) - y(measureValue(cell, measure)))
    .attr('fill', (cell) => color(cell.group));
}
