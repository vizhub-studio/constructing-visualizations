import { brush } from 'd3-brush';
import type { ScaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { selectedCountyIds, type Window } from './selection';
import { createHighlight } from './createHighlight';
import { scheduleHighlight } from './scheduleHighlight';
import type { Cell, County } from './countyIndicators';
import {
  gap,
  pointColor,
  pointRadius,
  pointOpacity,
  formatCount,
} from './config';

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
    const g = select(this);
    const x = scales[cell.i],
      y = scales[cell.j];
    g.selectAll('rect.frame')
      .data([cell])
      .join('rect')
      .attr('class', 'frame')
      .attr('x', gap)
      .attr('y', gap)
      .attr('width', size - 2 * gap)
      .attr('height', size - 2 * gap)
      .attr('fill', 'none')
      .attr('stroke', '#ddd');
    g.selectAll<SVGTextElement, string>('text.label')
      .data(cell.i === cell.j ? [cell.x.label, cell.x.unit, cell.x.source] : [])
      .join('text')
      .attr('class', 'label')
      .attr('x', size / 2)
      .attr('y', (_, k) => size / 2 + (k - 1) * fontSize * 1.4)
      .attr('text-anchor', 'middle')
      .attr('font-size', fontSize)
      .text((d) => d);
    g.selectAll<SVGTextElement, Cell>('text.count')
      .data(cell.i === cell.j ? [] : [cell])
      .join('text')
      .attr('class', 'count')
      .attr('x', size - gap - 3)
      .attr('y', gap + fontSize)
      .attr('text-anchor', 'end')
      .attr('font-size', fontSize - 1)
      .attr('fill', '#555')
      .text((d) => 'n = ' + formatCount(d.points.length));
    g.selectAll<SVGCircleElement, County>('circle')
      .data(x && y ? cell.points : [], (d) => d.fips)
      .join('circle')
      .attr('cx', (d) => x!(cell.x.value(d)))
      .attr('cy', (d) => size - y!(cell.y.value(d)))
      .attr('r', pointRadius)
      .attr('fill', pointColor)
      .attr('opacity', pointOpacity);
    if (cell.i === cell.j || !x || !y) return;
    const behavior = brush<unknown>()
      .extent([
        [gap, gap],
        [size - gap, size - gap],
      ])
      .on('start brush end', (event) => {
        if (!event.sourceEvent) return;
        if (
          event.type === 'start' &&
          active.current &&
          (cell.i !== active.current.i || cell.j !== active.current.j)
        ) {
          groups
            .filter(
              (d) => d.i === active.current?.i && d.j === active.current?.j,
            )
            .selectAll<SVGGElement, unknown>('g.brush')
            .each(function () {
              select<SVGGElement, unknown>(this).call(behavior.move, null);
            });
        }
        const box = event.selection;
        active.current = box
          ? {
              i: cell.i,
              j: cell.j,
              bounds: [
                [x.invert(box[0][0]), y.invert(size - box[1][1])],
                [x.invert(box[1][0]), y.invert(size - box[0][1])],
              ],
            }
          : null;
        if (event.type === 'end') scheduler.flush();
        else scheduler.queue();
      });
    const overlay = g
      .selectAll<SVGGElement, unknown>('g.brush')
      .data<unknown>([null])
      .join('g')
      .attr('class', 'brush')
      .call(behavior);
    const current = active.current;
    if (current?.i === cell.i && current.j === cell.j) {
      const [[left, low], [right, high]] = current.bounds;
      overlay.call(behavior.move, [
        [x(left), size - y(high)],
        [x(right), size - y(low)],
      ]);
    }
  });
  highlight = createHighlight(layer, pointOpacity);
  scheduler.flush();
  return () => {
    scheduler.cancel();
    groups.selectAll('g.brush').on('.brush', null);
  };
}
