import type { Selection } from 'd3-selection';
import type { Cell } from './countyIndicators';
import { gap, formatCount } from './config';

export function renderCellFrame(
  g: Selection<SVGGElement, Cell, null, undefined>,
  cell: Cell,
  size: number,
  fontSize: number,
) {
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
}
