import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
import {
  legendDotRadius,
  legendFontSize,
  legendTickPadding,
  legendTickSpacing,
} from './legendConfig';

// Each legend tick is a color swatch plus its species name. Hovering a tick
// sets the hovered species, which every layer derives its appearance from.
export function renderLegendTicks(
  legend: Selection<SVGGElement, unknown, null, undefined>,
  colorScale: ScaleOrdinal<string, string>,
  setHoveredSpecies: (species: string | null) => void,
) {
  const ticks = legend
    .selectAll<SVGGElement, string>('g.tick')
    .data(colorScale.domain())
    .join((enter) => {
      const tick = enter.append('g').attr('class', 'tick');
      tick.append('circle');
      tick.append('text');
      return tick;
    })
    .attr('transform', (_d, i) => `translate(0, ${i * legendTickSpacing})`)
    .style('cursor', 'pointer')
    .style('user-select', 'none')
    .on('mouseover', (_event, d) => setHoveredSpecies(d))
    .on('mouseout', () => setHoveredSpecies(null));

  ticks
    .select('circle')
    .attr('r', legendDotRadius)
    .attr('fill', (d) => colorScale(d));
  ticks
    .select('text')
    .attr('x', legendTickPadding)
    .attr('dy', '0.32em')
    .attr('font-size', legendFontSize)
    .attr('font-family', 'sans-serif')
    .text((d) => d);

  return ticks;
}
