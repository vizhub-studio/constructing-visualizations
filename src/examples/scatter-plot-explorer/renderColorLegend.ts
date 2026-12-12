import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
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

  renderLegendTicks(group, colorScale, setHoveredSpecies)
    .transition()
    .duration(transitionDuration)
    .style('opacity', (d) =>
      hoveredSpecies === null || d === hoveredSpecies ? 1 : fadedOpacity,
    );
}
