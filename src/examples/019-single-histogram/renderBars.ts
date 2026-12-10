import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import { easeLinear } from 'd3-ease';
import 'd3-transition'; // Adds the `.transition()` method to selections.
import { barGeometry } from './barGeometry';
import { binKey, type HistogramBin } from './binAccessors';
import { barFill, transitionDuration } from './config';
import { enterBars } from './enterBars';
import { exitBars } from './exitBars';

export interface RenderBarsOptions {
  bins: HistogramBin[];
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
  onHoverBin: (bin: HistogramBin | null) => void;
}

export function renderBars(
  bars: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderBarsOptions,
) {
  const { bins, xScale, yScale, onHoverBin } = options;
  const geometry = barGeometry(xScale, yScale);
  const { baseline, barX, barWidth, barTop, barHeight } = geometry;
  const rects = bars
    .selectAll<SVGRectElement, HistogramBin>('rect')
    // Keys combine the actual bin count and the index. A new count changes
    // every key, so D3 exits the old bars and enters a fresh set.
    .data(bins, binKey)
    .join(
      (enter) => enterBars(enter, geometry),
      // A bar that is still shrinking can be reclaimed, so unmark it.
      (update) => update.classed('exiting', false),
      (exit) => exitBars(exit, baseline),
    );
  rects
    .on('mouseenter', (_event, bin) => onHoverBin(bin))
    .on('mouseleave', () => onHoverBin(null))
    .attr('fill', barFill);
  rects
    .transition('bars')
    .ease(easeLinear) // Steady while the slider is dragged.
    .duration(transitionDuration)
    .attr('x', barX)
    .attr('y', barTop)
    .attr('width', barWidth)
    .attr('height', barHeight);
}
