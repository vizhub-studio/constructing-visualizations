import type { ScaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { selectedCountyIds, type Window } from './selection';
import { createHighlight } from './createHighlight';
import { scheduleHighlight } from './scheduleHighlight';
import type { Cell } from './countyIndicators';
import { pointOpacity } from './config';
import { renderCellFrame } from './renderCellFrame';
import { renderCellPoints } from './renderCellPoints';
import { installCellBrush } from './installCellBrush';

export function renderCells(
  layer: SVGGElement,
  cells: Cell[],
  size: number,
  scales: (ScaleLinear<number, number> | null)[],
  active: { current: Window | null },
) {
  const fontSize = Math.max(8, Math.min(12, size / 14));
  const groups = select(layer)
    .selectAll<SVGGElement, Cell>('g.cell')
    .data(cells, (d) => d.i + ':' + d.j)
    .join('g')
    .attr('class', 'cell')
    .attr(
      'transform',
      (d) => 'translate(' + d.i * size + ',' + d.j * size + ')',
    );
  let highlight: ReturnType<typeof createHighlight> | null = null;
  const scheduler = scheduleHighlight(() => {
    highlight?.(selectedCountyIds(cells, active.current));
  });
  groups.each(function (cell) {
    const g = select<SVGGElement, Cell>(this);
    const x = scales[cell.i], y = scales[cell.j];
    renderCellFrame(g, cell, size, fontSize);
    renderCellPoints(g, cell, size, x, y);
    if (cell.i !== cell.j && x && y) {
      installCellBrush(g, groups, cell, size, x, y, active, scheduler);
    }
  });
  highlight = createHighlight(layer, pointOpacity);
  scheduler.flush();
  return () => {
    scheduler.cancel();
    groups.selectAll('g.brush').on('.brush', null);
  };
}
