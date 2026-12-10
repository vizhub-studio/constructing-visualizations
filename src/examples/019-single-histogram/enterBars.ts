import type { EnterElement, Selection } from 'd3-selection';
import type { BarGeometry } from './barGeometry';
import type { HistogramBin } from './binAccessors';
import { barFill } from './config';

// New bars start with no height at the baseline, then grow to their geometry.
export function enterBars(
  enter: Selection<EnterElement, HistogramBin, SVGGElement, unknown>,
  { baseline, barX, barWidth }: BarGeometry,
) {
  return enter
    .append('rect')
    .attr('x', barX)
    .attr('y', baseline)
    .attr('width', barWidth)
    .attr('height', 0)
    .attr('fill', barFill);
}
