import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
// Importing d3-transition augments selections with the `.transition()` method.
import 'd3-transition';
import { renderLegendTicks } from './renderLegendTicks';
import { fadedOpacity, transitionDuration } from './config';

export interface RenderColorLegendOptions {
  colorScale: ScaleOrdinal<string, string>;
  hoveredSpecies: string | null;
  setHoveredSpecies: (species: string | null) => void;
}

export function renderColorLegend(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderColorLegendOptions,
) {
  const { colorScale, hoveredSpecies, setHoveredSpecies } = options;

  // Fade the ticks that do not match the hovered species. A D3 transition
  // animates the opacity so the highlight change feels smooth.
  renderLegendTicks(group, colorScale, setHoveredSpecies)
    .transition()
    .duration(transitionDuration)
    .style('opacity', (d) =>
      hoveredSpecies === null || d === hoveredSpecies ? 1 : fadedOpacity,
    );
}
