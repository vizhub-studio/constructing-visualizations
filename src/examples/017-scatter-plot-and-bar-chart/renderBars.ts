import type { Selection } from 'd3-selection';
// Importing d3-transition augments selections with the `.transition()` method.
import 'd3-transition';
import { growBars, type BarGeometry } from './growBars';
import { highlightOpacity } from './highlight';
import { barColorValue, barXValue, type SpeciesDatum } from './speciesDatum';
import { transitionDuration } from './config';

export interface RenderBarsOptions extends BarGeometry {
  data: SpeciesDatum[];
  hoveredSpecies: string | null;
  onHoverSpecies: (species: string | null) => void;
}

export function renderBars(
  bars: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderBarsOptions,
) {
  const { data, xScale, yScale, colorScale } = options;
  const { hoveredSpecies, onHoverSpecies } = options;
  const rects = bars
    .selectAll<SVGRectElement, SpeciesDatum>('rect')
    // Key the join by species so updating the measure moves the same bars
    // rather than replacing them. New bars start collapsed at the baseline.
    .data(data, barXValue)
    .join((enter) =>
      enter
        .append('rect')
        .attr('x', (d) => xScale(barXValue(d)) ?? 0)
        .attr('y', yScale(0))
        .attr('height', 0)
        .attr('width', xScale.bandwidth())
        .attr('fill', (d) => colorScale(barColorValue(d))),
    )
    // Hovering a bar reports its species, which highlights that species in the
    // scatter plot as well.
    .on('mouseenter', (_event, d) => onHoverSpecies(barColorValue(d)))
    .on('mouseleave', () => onHoverSpecies(null));

  growBars(rects, options);
  // Fade the bars that do not match the hovered species quickly, so the
  // coordinated highlight reads even while the bars are still growing.
  rects
    .transition('appearance')
    .duration(transitionDuration)
    .style('opacity', (d) =>
      highlightOpacity(barColorValue(d), hoveredSpecies),
    );
}
