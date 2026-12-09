import type { Selection } from 'd3-selection';
// Importing d3-transition augments selections with the `.transition()` method.
import 'd3-transition';
import type { PenguinRow } from './usePenguinsDataset';
import {
  colorValue,
  fadedOpacity,
  hoveredMarkRadius,
  markRadius,
  transitionDuration,
} from './config';

// Coordinated highlighting: while a species is hovered, everything that
// belongs to another species fades.
export function highlightOpacity(species: string, hovered: string | null) {
  return hovered !== null && species !== hovered ? fadedOpacity : 1;
}

// Radius and opacity respond immediately to hovering a bar: the marks of the
// hovered species grow and stay fully opaque, and the rest fade.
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
