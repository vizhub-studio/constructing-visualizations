import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
// Importing d3-transition augments selections with the `.transition()` method.
import 'd3-transition';
import type { PenguinRow } from './usePenguinsDataset';
import type { ScatterScales } from './useScatterScales';
import { highlightMarks } from './highlight';
import { colorValue, scatterDuration, scatterStaggerMaxDelay } from './config';

export interface RenderMarksOptions extends ScatterScales {
  data: PenguinRow[];
  colorScale: ScaleOrdinal<string, string>;
  xValue: (row: PenguinRow) => number;
  yValue: (row: PenguinRow) => number;
  hoveredSpecies: string | null;
}

export function renderMarks(
  marks: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderMarksOptions,
) {
  const { data, xScale, yScale, colorScale, xValue, yValue } = options;
  const { hoveredSpecies } = options;
  // Spread a fixed maximum delay across the marks so they cascade into their
  // new positions instead of all moving at once.
  const delayPerItem = scatterStaggerMaxDelay / Math.max(data.length, 1);

  const circles = marks
    .selectAll<SVGCircleElement, PenguinRow>('circle')
    .data(data)
    .join('circle')
    .attr('fill', (d) => colorScale(colorValue(d)));

  // Positions use their own named transition so the slow, staggered move
  // between encodings can coexist with the quick hover response below.
  circles
    .transition('position')
    .delay((_d, i) => i * delayPerItem)
    .duration(scatterDuration)
    .attr('cx', (d) => xScale(xValue(d)))
    .attr('cy', (d) => yScale(yValue(d)));

  highlightMarks(circles, hoveredSpecies);
}
