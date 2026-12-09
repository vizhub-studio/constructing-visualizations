import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
// Importing d3-transition augments selections with the `.transition()` method.
import 'd3-transition';
import type { PenguinRow } from './usePenguinsDataset';
import type { ScatterScales } from './useScatterScales';
import { markOpacity } from './focus';
import {
  colorValue,
  markRadius,
  scatterDuration,
  scatterStaggerMaxDelay,
} from './config';

export interface RenderMarksOptions extends ScatterScales {
  data: PenguinRow[];
  colorScale: ScaleOrdinal<string, string>;
  xValue: (row: PenguinRow) => number;
  yValue: (row: PenguinRow) => number;
  hoveredSpecies: string | null;
  isSelected: (row: PenguinRow) => boolean;
}

export function renderMarks(
  marks: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderMarksOptions,
) {
  const { data, xScale, yScale, colorScale, xValue, yValue } = options;
  const { hoveredSpecies, isSelected } = options;
  const delayPerItem = scatterStaggerMaxDelay / Math.max(data.length, 1);
  const circles = marks
    .selectAll<SVGCircleElement, PenguinRow>('circle')
    .data(data)
    .join('circle')
    .attr('r', markRadius)
    .attr('fill', (d) => colorScale(colorValue(d)));
  // Position is the only thing on a mark that animates: the slow, staggered
  // move between encodings. Opacity is set directly, so the fade lands exactly
  // when the brush or the hover changes.
  circles
    .transition('position')
    .delay((_d, i) => i * delayPerItem)
    .duration(scatterDuration)
    .attr('cx', (d) => xScale(xValue(d)))
    .attr('cy', (d) => yScale(yValue(d)));
  circles.style('opacity', (d) => markOpacity(d, isSelected, hoveredSpecies));
}
