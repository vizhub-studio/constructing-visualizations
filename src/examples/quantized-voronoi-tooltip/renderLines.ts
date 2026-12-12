import type { Selection } from 'd3-selection';
import { line } from 'd3-shape';
import type { MacroRow } from './parseMacroRow';
import type { Scales } from './makeScales';
import { series } from './config';
import { date } from './datedRows';

export function renderLines(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  rows: MacroRow[],
  { x, y }: Scales,
  active: string | null,
) {
  selection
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
