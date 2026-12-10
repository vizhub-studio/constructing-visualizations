import 'd3-transition';
import { easeLinear } from 'd3-ease';
import type { Selection } from 'd3-selection';
import type { HistogramBin } from './binAccessors';
import { transitionDuration } from './config';

// The outgoing generation shrinks back to the baseline, then leaves.
// Removing the pointer handlers first keeps a bar that is on its way out
// from updating the hover readout.
export function exitBars(
  exit: Selection<SVGRectElement, HistogramBin, SVGGElement, unknown>,
  baseline: number,
) {
  return (
    exit
      .classed('exiting', true)
      // Keep the outgoing generation above the incoming bars so its shrink
      // stays visible instead of being covered by bars growing in front.
      .raise()
      .on('mouseenter', null)
      .on('mouseleave', null)
      .transition('bars')
      .ease(easeLinear)
      .duration(transitionDuration)
      .attr('y', baseline)
      .attr('height', 0)
      .remove()
  );
}
