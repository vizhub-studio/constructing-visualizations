import type { Selection } from 'd3-selection';
import 'd3-transition';
import type { PenguinRow } from './PenguinRow';
import {
  colorValue,
  fadedOpacity,
  hoveredMarkRadius,
  markRadius,
  transitionDuration,
} from './config';

export function highlightOpacity(species: string, hovered: string | null) {
  return hovered !== null && species !== hovered ? fadedOpacity : 1;
}

export function highlightMarks(
  circles: Selection<SVGCircleElement, PenguinRow, SVGGElement, unknown>,
  hovered: string | null,
) {
  circles
    .transition('appearance')
    .duration(transitionDuration)
    .attr('r', (d) =>
      colorValue(d) === hovered ? hoveredMarkRadius : markRadius,
    )
    .style('opacity', (d) => highlightOpacity(colorValue(d), hovered));
}
