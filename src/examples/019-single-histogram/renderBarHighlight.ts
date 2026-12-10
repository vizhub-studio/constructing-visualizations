import type { Selection } from 'd3-selection';
import type { HistogramBin } from './binAccessors';
import { barFill, hoveredBarFill } from './config';

// Hover is applied in a separate pass. Re-running the data join on every hover
// would restart the current bar transitions and the shrinking of older
// generations, so hover only changes the fill of settled bars.
export function renderBarHighlight(
  bars: Selection<SVGGElement, unknown, null, undefined>,
  hoveredBin: HistogramBin | null,
) {
  bars
    .selectAll<SVGRectElement, HistogramBin>('rect:not(.exiting)')
    .attr('fill', (bin) => (bin === hoveredBin ? hoveredBarFill : barFill));
}
