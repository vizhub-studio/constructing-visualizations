import type { Selection } from 'd3-selection';
import { easeLinear } from 'd3-ease';
// Importing d3-transition augments selections with the `.transition()` method.
import 'd3-transition';
import { growBars, type BarGeometry } from './growBars';
import { barColorValue, barXValue, type SpeciesDatum } from './speciesDatum';
import { barOpacity } from './focus';
import { transitionDuration } from './config';

export interface RenderBarsOptions extends BarGeometry {
  data: SpeciesDatum[];
  // Faded for the inert background, solid for the hoverable selection.
  baseOpacity: number;
  hoveredSpecies?: string | null;
  onHoverSpecies?: (species: string | null) => void;
}

// One join and transitions shared by both layers, so they grow in step.
export function renderBars(
  bars: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderBarsOptions,
) {
  const { data, xScale, yScale, colorScale, baseOpacity } = options;
  const { hoveredSpecies = null, onHoverSpecies } = options;
  const rects = bars
    .selectAll<SVGRectElement, SpeciesDatum>('rect')
    // Key the join by species so the measure or the brush moves the same bars.
    .data(data, barXValue)
    .join((enter) =>
      enter
        .append('rect')
        .attr('x', (d) => xScale(barXValue(d)) ?? 0)
        .attr('y', yScale(0))
        .attr('height', 0)
        .attr('width', xScale.bandwidth())
        .attr('fill', (d) => colorScale(barColorValue(d))),
    );
  if (onHoverSpecies) {
    rects
      .on('mouseenter', (_event, d) => onHoverSpecies(barColorValue(d)))
      .on('mouseleave', () => onHoverSpecies(null));
  }
  growBars(rects, options);
  // Fade quickly, so the highlight reads even while the bars are growing.
  rects
    .transition('appearance')
    .ease(easeLinear)
    .duration(transitionDuration)
    .style('opacity', (d) => barOpacity(d, hoveredSpecies, baseOpacity));
}
