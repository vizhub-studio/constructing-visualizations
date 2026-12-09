import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
// Importing d3-transition augments selections with the `.transition()` method.
import 'd3-transition';
import type { PenguinRow } from './usePenguinsDataset';
import type { Placement } from './voronoiCells';
import { markOpacityFor, markRadiusFor, type Hover } from './markAppearance';
import {
  circleDuration,
  circleStaggerMaxDelay,
  colorValue,
  transitionDuration,
} from './config';

export interface RenderMarksOptions extends Placement, Hover {
  data: PenguinRow[];
  colorScale: ScaleOrdinal<string, string>;
}

export function renderMarks(
  marks: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderMarksOptions,
) {
  const { data, xScale, yScale, colorScale, xValue, yValue } = options;
  // Spread a fixed maximum delay across the marks so they cascade into their
  // new positions instead of all moving at once.
  const delayPerItem = circleStaggerMaxDelay / Math.max(data.length, 1);

  const circles = marks
    .selectAll('circle')
    .data(data)
    .join('circle')
    .attr('fill', (d) => colorScale(colorValue(d)));

  // Positions use their own named transition so a slow, staggered move between
  // encodings can coexist with the quick hover response below. Because these
  // transitions target different attributes, they run concurrently.
  circles
    .transition('position')
    .delay((_d, i) => i * delayPerItem)
    .duration(circleDuration)
    .attr('cx', (d) => xScale(xValue(d)))
    .attr('cy', (d) => yScale(yValue(d)));

  circles
    .transition('appearance')
    .duration(transitionDuration)
    .attr('r', (_d, i) => markRadiusFor(i, options))
    .style('opacity', (d, i) => markOpacityFor(d, i, options));
}
