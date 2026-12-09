import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
import { easeLinear } from 'd3-ease';
// Importing d3-transition augments selections with the `.transition()` method.
import 'd3-transition';
import type { BarScales } from './useBarScales';
import { barColorValue, barXValue, barYValue } from './speciesDatum';
import type { SpeciesDatum } from './speciesDatum';
import { barDuration, barStaggerMaxDelay, margin } from './config';

export interface BarGeometry extends BarScales {
  colorScale: ScaleOrdinal<string, string>;
}

// Moves and grows the bars to their values, in a gentle stagger. Linear easing
// keeps growth steady: while brushing, this transition restarts every throttle
// interval, and a curve would read as the bars speeding up and slowing down.
export function growBars(
  rects: Selection<SVGRectElement, SpeciesDatum, SVGGElement, unknown>,
  { xScale, yScale, colorScale }: BarGeometry,
) {
  const delayPerItem = barStaggerMaxDelay / Math.max(rects.size(), 1);
  const baseline = yScale(0);
  // The y scale holds the global domain, so a selection can measure taller
  // than the axis allows (a mean over a high subset, for instance). Cap such a
  // bar at the top of the plot area rather than letting it cover the title.
  const barTop = (d: SpeciesDatum) =>
    Math.max(margin.top, yScale(barYValue(d)));
  rects
    .transition('bars')
    .ease(easeLinear)
    .delay((_d, i) => i * delayPerItem)
    .duration(barDuration)
    .attr('x', (d) => xScale(barXValue(d)) ?? 0)
    .attr('y', barTop)
    .attr('width', xScale.bandwidth())
    .attr('height', (d) => Math.max(0, baseline - barTop(d)))
    .attr('fill', (d) => colorScale(barColorValue(d)));
}
