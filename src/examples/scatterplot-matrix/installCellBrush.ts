import { brush } from 'd3-brush';
import { select, type Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import type { Cell } from './countyIndicators';
import type { Window } from './selection';
import type { scheduleHighlight } from './scheduleHighlight';
import { gap } from './config';
import { toBounds, toPixels } from './brushCoordinates';

type Scale = ScaleLinear<number, number>;
type Groups = Selection<SVGGElement, Cell, SVGGElement, unknown>;

export function installCellBrush(
  g: Selection<SVGGElement, Cell, null, undefined>,
  groups: Groups, cell: Cell, size: number, x: Scale, y: Scale,
  active: { current: Window | null },
  scheduler: ReturnType<typeof scheduleHighlight>,
) {
  const behavior = brush<unknown>()
    .extent([[gap, gap], [size - gap, size - gap]])
    .on('start brush end', (event) => {
      if (!event.sourceEvent) return;
      const previous = active.current;
      if (event.type === 'start' && previous &&
        (cell.i !== previous.i || cell.j !== previous.j)) {
        groups.filter((d) => d.i === previous.i && d.j === previous.j)
          .selectAll<SVGGElement, unknown>('g.brush')
          .each(function () {
            select<SVGGElement, unknown>(this).call(behavior.move, null);
          });
      }
      const box = event.selection;
      active.current = box
        ? { i: cell.i, j: cell.j, bounds: toBounds(box, x, y, size) }
        : null;
      if (event.type === 'end') scheduler.flush();
      else scheduler.queue();
    });
  const overlay = g.selectAll<SVGGElement, unknown>('g.brush')
    .data<unknown>([null])
    .join('g')
    .attr('class', 'brush')
    .call(behavior);
  const current = active.current;
  if (current?.i === cell.i && current.j === cell.j) {
    overlay.call(behavior.move, toPixels(current.bounds, x, y, size));
  }
}
