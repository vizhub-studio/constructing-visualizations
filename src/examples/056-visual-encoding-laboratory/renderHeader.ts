import type { CellsSelection } from './RenderCells';
import { fontSize, itemLabel, letterY, valueY } from './config';

export interface RenderHeaderOptions {
  values: number[];
  showValues: boolean;
  cellWidth: number;
}

export function renderHeader(
  selection: CellsSelection,
  { values, showValues, cellWidth }: RenderHeaderOptions,
) {
  const x = (_: number, i: number) => (i + 0.5) * cellWidth;
  const row = (className: string, y: number, data: number[]) =>
    selection
      .selectAll(`text.${className}`)
      .data(data)
      .join('text')
      .attr('class', className)
      .attr('x', x)
      .attr('y', y)
      .attr('text-anchor', 'middle')
      .attr('font-size', fontSize)
      .attr('font-family', 'sans-serif');

  row('letter', letterY, values).text((_, i) => itemLabel(i));
  row('value', valueY, showValues ? values : []).text((value) => value);
}
