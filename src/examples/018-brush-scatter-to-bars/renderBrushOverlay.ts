import { brush } from 'd3-brush';
import type { BrushBehavior, D3BrushEvent } from 'd3-brush';
import type { Selection } from 'd3-selection';
import type { ScatterScales } from './useScatterScales';
import type { DomainRect } from './brushPredicate';
import { brushExtent, invertSelection, projectRange } from './brushProjection';
import type { RectSelection } from './brushProjection';
import { brushFill, brushFillOpacity, brushStroke } from './brushConfig';

export interface RenderBrushOverlayOptions extends ScatterScales {
  width: number;
  height: number;
  // The committed data-space selection, re-projected when the scales change.
  range: DomainRect | null;
  onBrush: (rect: DomainRect | null) => void;
}

// A rectangular brush constrained to the plot area. While the gesture moves we
// invert the pixel rectangle into data space and report that interval upward.
// An empty selection reports null, which clears the filter.
export function renderBrushOverlay(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderBrushOverlayOptions,
) {
  const { width, height, range, onBrush } = options;
  // Re-projecting the stored interval is a programmatic sync, not a gesture, so
  // its events must not be reported back to React as a new selection.
  let reprojecting = false;
  const brushBehavior: BrushBehavior<unknown> = brush<unknown>()
    .extent(brushExtent(width, height))
    .on('brush end', (event: D3BrushEvent<unknown>) => {
      if (reprojecting) return;
      const selection = event.selection as RectSelection | null;
      onBrush(selection ? invertSelection(selection, options) : null);
    });
  group.call(brushBehavior);

  // After a resize or a change of encoding, re-project the stored data-space
  // interval (or clear it) so the rectangle agrees with the current scales.
  reprojecting = true;
  brushBehavior.move(group, range ? projectRange(range, options) : null);
  reprojecting = false;

  // Restyle the rectangle d3-brush generates to match the rest of the example.
  group
    .select<SVGRectElement>('.selection')
    .attr('fill', brushFill)
    .attr('fill-opacity', brushFillOpacity)
    .attr('stroke', brushStroke);
}
