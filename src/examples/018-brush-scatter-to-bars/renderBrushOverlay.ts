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
  range: DomainRect | null;
  onBrush: (rect: DomainRect | null) => void;
}

export function renderBrushOverlay(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderBrushOverlayOptions,
) {
  const { width, height, range, onBrush } = options;
  let reprojecting = false;
  const brushBehavior: BrushBehavior<unknown> = brush<unknown>()
    .extent(brushExtent(width, height))
    .on('brush end', (event: D3BrushEvent<unknown>) => {
      if (reprojecting) return;
      const selection = event.selection as RectSelection | null;
      onBrush(selection ? invertSelection(selection, options) : null);
    });
  group.call(brushBehavior);

  reprojecting = true;
  brushBehavior.move(group, range ? projectRange(range, options) : null);
  reprojecting = false;

  group
    .select<SVGRectElement>('.selection')
    .attr('fill', brushFill)
    .attr('fill-opacity', brushFillOpacity)
    .attr('stroke', brushStroke);
}
