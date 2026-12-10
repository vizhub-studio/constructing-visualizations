import { select } from 'd3-selection';
import { line } from 'd3-shape';
import type { MacroRow } from './parseMacroRow';
import { series } from './config';
import { date } from './datedRows';
import type { Scales } from './scales';

export function renderLines(
  layer: SVGGElement,
  rows: MacroRow[],
  { x, y }: Scales,
  active: string | null,
) {
  select(layer)
    .selectAll<SVGPathElement, (typeof series)[number]>('path')
    .data(series, (item) => item.label)
    .join('path')
    .attr('stroke', (item) => item.color)
    .attr('stroke-width', 2)
    .attr('fill', 'none')
    .attr('opacity', (item) => (!active || active === item.label ? 1 : 0.16))
    .attr('d', (item) =>
      line<MacroRow>()
        .defined((row) => Number.isFinite(item.value(row)))
        .x((row) => x(date(row)))
        .y((row) => y(item.value(row)))(rows),
    );
}
