import { select } from 'd3-selection';
import { line } from 'd3-shape';
import type { MacroRow } from './parseMacroRow';
import { unemployment } from './config';
import { date } from './datedRows';
import type { Scales } from './scales';

export function renderLine(
  layer: SVGGElement,
  rows: MacroRow[],
  { x, y }: Scales,
) {
  const path = line<MacroRow>()
    .defined((row) => Number.isFinite(unemployment(row)))
    .x((row) => x(date(row)))
    .y((row) => y(unemployment(row)));
  select(layer)
    .selectAll<SVGPathElement, MacroRow[]>('path')
    .data([rows])
    .join('path')
    .attr('stroke', 'black')
    .attr('stroke-width', 2)
    .attr('fill', 'none')
    .attr('d', path);
}
