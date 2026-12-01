import type { Bin } from 'd3-array';
import type { ScaleLinear } from 'd3-scale';
import type { Selection } from 'd3-selection';
import type { PenguinRow } from './usePenguinsDataset';
export type HistogramBin = Bin<PenguinRow, number> & { x0: number; x1: number };
interface Options { x: ScaleLinear<number, number>; y: ScaleLinear<number, number>; baseline: HistogramBin[]; selected: HistogramBin[] }
export function renderMarks(selection: Selection<SVGGElement, unknown, null, undefined>, { x, y, baseline, selected }: Options) {
  for (const [name, bins, color] of [['baseline', baseline, '#d4dbe2'], ['selected', selected, '#467d9e']] as const) {
    selection.selectAll<SVGRectElement, HistogramBin>('rect.' + name).data(bins).join('rect')
      .attr('class', name).attr('x', b => x(b.x0)).attr('y', b => y(b.length))
      .attr('width', b => Math.max(0, x(b.x1) - x(b.x0) - 1))
      .attr('height', b => y(0) - y(b.length)).attr('fill', color);
  }
}
