import type { Selection } from 'd3-selection';
// Importing d3-transition augments selections with the `.transition()` method.
import 'd3-transition';
import type { Scales } from './useScales';
import {
  barDuration,
  barStaggerMaxDelay,
  xValue,
  yValue,
  type SpeciesDatum,
} from './config';

export interface RenderBarsOptions extends Scales {
  data: SpeciesDatum[];
}

export function renderBars(
  bars: Selection<SVGGElement, unknown, null, undefined>,
  { data, xScale, yScale }: RenderBarsOptions,
) {
  // Spread a small fixed delay across the bars so they grow in a gentle
  // cascade rather than all at once when the measure changes.
  const delayPerItem = barStaggerMaxDelay / Math.max(data.length, 1);

  // New bars start collapsed at the baseline so the transition can grow them.
  const baseline = yScale(0);

  bars
    .selectAll<SVGRectElement, SpeciesDatum>('rect')
    // Key the join by the x accessor so updating the measure moves the same
    // bars rather than replacing them.
    .data(data, xValue)
    .join((enter) =>
      enter
        .append('rect')
        .attr('x', (d) => xScale(xValue(d)) ?? 0)
        .attr('y', baseline)
        .attr('height', 0)
        .attr('width', xScale.bandwidth())
        .attr('fill', 'black'),
    )
    .transition('bars')
    .delay((_d, i) => i * delayPerItem)
    .duration(barDuration)
    .attr('x', (d) => xScale(xValue(d)) ?? 0)
    .attr('y', (d) => yScale(yValue(d)))
    .attr('width', xScale.bandwidth())
    .attr('height', (d) => baseline - yScale(yValue(d)))
    .attr('fill', 'black');
}
