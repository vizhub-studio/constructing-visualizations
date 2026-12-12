import type { Selection } from 'd3-selection';
import type { HistogramBin } from './binAccessors';
import { barFill, hoveredBarFill } from './config';

export function renderBarHighlight(
  bars: Selection<SVGGElement, unknown, null, undefined>,
  hoveredBin: HistogramBin | null,
) {
  bars
    .selectAll<SVGRectElement, HistogramBin>('rect:not(.exiting)')
    .attr('fill', (bin) => (bin === hoveredBin ? hoveredBarFill : barFill));
}
