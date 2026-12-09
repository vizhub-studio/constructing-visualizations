import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
// Importing d3-transition augments selections with the `.transition()` method.
import 'd3-transition';
import { renderLegendTicks } from './renderLegendTicks';
import {
  fadedOpacity,
  legendFontSize,
  legendLabel,
  legendLabelOffset,
  transitionDuration,
} from './legendConfig';

export interface RenderColorLegendOptions {
  colorScale: ScaleOrdinal<string, string>;
  x: number;
  y: number;
  hoveredSpecies: string | null;
  setHoveredSpecies: (species: string | null) => void;
}

export function renderColorLegend(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderColorLegendOptions,
) {
  const { colorScale, x, y, hoveredSpecies, setHoveredSpecies } = options;
  const legend = group.attr('transform', `translate(${x}, ${y})`);

  legend
    .selectAll('text.color-legend-label')
    .data([null])
    .join('text')
    .attr('class', 'color-legend-label')
    .attr('x', 0)
    .attr('y', legendLabelOffset)
    .attr('font-size', legendFontSize)
    .attr('font-family', 'sans-serif')
    .text(legendLabel);

  // Fade the ticks that do not match the hovered species. A D3 transition
  // animates the opacity so the highlight change feels smooth.
  renderLegendTicks(legend, colorScale, setHoveredSpecies)
    .transition()
    .duration(transitionDuration)
    .style('opacity', (d) =>
      hoveredSpecies === null || d === hoveredSpecies ? 1 : fadedOpacity,
    );
}
